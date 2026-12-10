require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline/promises");
const { stdin, stdout } = require("process");

const connectDB = require("../config/db");
const User = require("../models/User");
const Organization = require("../models/Organization");

const rl = readline.createInterface({ input: stdin, output: stdout });

const createOwner = async () => {
  let organization;

  try {
    await connectDB();

    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      console.log("An account already exists. Use the public shop registration page for a new business.");
      return;
    }

    const shopName = await rl.question("Shop/business name: ");
    const name = await rl.question("Owner name: ");
    const email = (await rl.question("Owner email: ")).trim().toLowerCase();
    const password = await rl.question("Owner password (minimum 8 characters): ");

    if (shopName.trim().length < 2 || name.trim().length < 2 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      console.log("Enter a valid shop name, owner name, email and password.");
      return;
    }

    organization = await Organization.create({
      name: shopName.trim(),
      slug: `initial-shop-${require("crypto").randomBytes(3).toString("hex")}`,
      plan: "free"
    });

    const user = await User.create({
      name: name.trim(),
      email,
      password: await bcrypt.hash(password, 12),
      organization: organization._id,
      role: "owner"
    });

    organization.owner = user._id;
    await organization.save();

    console.log("Shop owner account created successfully.");
  } catch (error) {
    if (organization?._id) {
      await Organization.deleteOne({ _id: organization._id }).catch(() => {});
    }
    console.error("Owner creation failed:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
};

createOwner();
