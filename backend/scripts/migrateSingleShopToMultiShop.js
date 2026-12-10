require("dotenv").config();

const mongoose = require("mongoose");
const isDryRun = process.argv.includes("--dry-run");

// A preview must not trigger Mongoose's automatic schema index creation.
if (isDryRun) mongoose.set("autoIndex", false);

const connectDB = require("../config/db");
const User = require("../models/User");
const Organization = require("../models/Organization");
const Product = require("../models/Product");
const Supplier = require("../models/Supplier");
const StockBatch = require("../models/StockBatch");
const StockTransaction = require("../models/StockTransaction");
const Sale = require("../models/Sale");

const unassignedFilter = {
  $or: [{ organization: { $exists: false } }, { organization: null }]
};

async function migrate() {
  await connectDB();

  try {
    const legacyCollections = [Product, Supplier, StockBatch, StockTransaction, Sale];
    const existingOrganization = await Organization.findOne({
      slug: "vetcare-main-shop"
    });

    // On retries, always keep the owner already recorded on the migration
    // organization. This avoids selecting another unassigned employee as owner.
    let recordedOwner = null;
    if (existingOrganization?.owner) {
      recordedOwner = await User.findById(existingOrganization.owner)
        .select("_id name email organization");

      if (!recordedOwner) {
        throw new Error(
          "The VetCare Main Shop workspace points to an owner account that cannot be found. " +
          "Stop and inspect the database before continuing."
        );
      }

      if (
        recordedOwner.organization &&
        String(recordedOwner.organization) !== String(existingOrganization._id)
      ) {
        throw new Error(
          "The recorded migration owner belongs to a different workspace. " +
          "Stop and inspect the database before continuing."
        );
      }
    }

    // The original single-shop system created its administrator first.
    // Use the oldest unassigned account only when no migration owner is recorded.
    const firstLegacyUser = recordedOwner || await User.findOne(unassignedFilter)
      .sort({ createdAt: 1, _id: 1 })
      .select("_id name email organization");

    const unassignedUserCount = await User.countDocuments(unassignedFilter);
    const unassignedCounts = await Promise.all(
      legacyCollections.map(model => model.countDocuments(unassignedFilter))
    );

    if (unassignedUserCount === 0 && unassignedCounts.every(count => count === 0)) {
      console.log("No unassigned legacy shop data found. No migration was necessary.");
      return;
    }

    if (!firstLegacyUser) {
      throw new Error(
        "Legacy shop records exist but there is no unassigned user to become the owner. " +
        "Do not continue until an owner account has been identified."
      );
    }

    const targetName =
      existingOrganization?.name ||
      process.env.DEFAULT_SHOP_NAME ||
      "VetCare Main Shop";

    const preview = {
      mode: isDryRun ? "DRY RUN — no database changes will be made" : "EXECUTION",
      organizationAction: existingOrganization ? "reuse existing workspace" : "create workspace",
      targetOrganization: {
        id: existingOrganization?._id?.toString() || "(will be created)",
        name: targetName,
        slug: "vetcare-main-shop"
      },
      ownerCandidate: {
        id: firstLegacyUser._id.toString(),
        name: firstLegacyUser.name,
        email: firstLegacyUser.email
      },
      unassignedRecords: {
        users: unassignedUserCount,
        products: unassignedCounts[0],
        suppliers: unassignedCounts[1],
        stockBatches: unassignedCounts[2],
        stockTransactions: unassignedCounts[3],
        sales: unassignedCounts[4]
      }
    };

    console.log("Migration preview:");
    console.log(JSON.stringify(preview, null, 2));

    if (isDryRun) {
      console.log("Dry run complete. No users, organizations, products, suppliers, batches, transactions, sales or indexes were changed.");
      console.log("Review the owner and counts above before taking a verified backup and running the actual migration.");
      return;
    }

    let organization = existingOrganization;
    if (!organization) {
      organization = await Organization.create({
        name: targetName,
        slug: "vetcare-main-shop",
        owner: firstLegacyUser._id,
        plan: "free"
      });
    }

    // Existing single-shop records are assigned to the original admin's shop.
    await User.updateMany(unassignedFilter, {
      $set: { organization: organization._id, role: "staff", isActive: true }
    });
    await User.updateOne(
      { _id: firstLegacyUser._id },
      { $set: { organization: organization._id, role: "owner", isActive: true } }
    );
    await Organization.updateOne(
      { _id: organization._id },
      { $set: { owner: firstLegacyUser._id } }
    );

    for (const Model of legacyCollections) {
      const update = { organization: organization._id };
      if (Model === Sale) update.createdBy = firstLegacyUser._id;
      const result = await Model.updateMany(unassignedFilter, { $set: update });
      console.log(`Assigned ${result.modifiedCount} ${Model.modelName} record(s).`);
    }

    // Older versions used one globally unique saleNumber index. Sale numbers
    // are now unique per organization, so replace that index safely.
    try {
      await Sale.collection.dropIndex("saleNumber_1");
    } catch (error) {
      if (error.codeName !== "IndexNotFound" && error.code !== 27) throw error;
    }
    await Sale.collection.createIndex(
      { organization: 1, saleNumber: 1 },
      { unique: true, name: "organization_1_saleNumber_1" }
    );

    console.log(`Migration complete. Existing records belong to "${organization.name}".`);
    console.log("The original admin email remains the shop owner's login.");
  } finally {
    await mongoose.disconnect();
  }
}

migrate().catch(error => {
  console.error("Multi-shop migration failed:", error.message);
  process.exitCode = 1;
});
