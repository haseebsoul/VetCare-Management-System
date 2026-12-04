require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline/promises");
const { stdin, stdout } = require("process");

const connectDB = require("../config/db");
const User = require("../models/User");

const rl = readline.createInterface({ input: stdin, output: stdout });

const createAdmin = async () => {
  try {
    await connectDB();

    // Check whether an admin already exists
    const existingAdmin = await User.findOne();

    if (existingAdmin) {
      console.log("An admin account already exists.");
      return;
    }

    // Get admin details from terminal
    const name = await rl.question("Admin name: ");
    const email = await rl.question("Admin email: ");
    const password = await rl.question("Admin password: ");

    if (!name.trim() || !email.trim() || password.length < 8) {
      console.log("Enter a name, valid email and password of at least 8 characters.");
      return;
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword
    });

    console.log("Admin account created successfully.");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
};

createAdmin();