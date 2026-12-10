require("dotenv").config();

const mongoose = require("mongoose");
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

    // If a previous attempt assigned the users but stopped while assigning
    // the remaining collections, reuse that same owner and organization.
    const firstLegacyUser =
      await User.findOne(unassignedFilter).select("_id name email") ||
      (existingOrganization?.owner
        ? await User.findById(existingOrganization.owner).select("_id name email")
        : null);
    const unassignedCounts = await Promise.all(
      legacyCollections.map(model => model.countDocuments(unassignedFilter))
    );

    if (!firstLegacyUser && unassignedCounts.every(count => count === 0)) {
      console.log("No unassigned legacy shop data found. No migration was necessary.");
      return;
    }

    if (!firstLegacyUser) {
      throw new Error(
        "Legacy shop records exist but there is no unassigned user to become the owner. " +
        "Do not continue until an owner account has been identified."
      );
    }

    let organization = existingOrganization;
    if (!organization) {
      organization = await Organization.create({
        name: process.env.DEFAULT_SHOP_NAME || "VetCare Main Shop",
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
