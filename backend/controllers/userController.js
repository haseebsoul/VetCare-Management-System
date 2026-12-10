const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Organization = require("../models/Organization");

const normalizeEmail = value => String(value || "").trim().toLowerCase();
const emailIsValid = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const validPassword = value =>
  typeof value === "string" &&
  value.length >= 8 &&
  Buffer.byteLength(value, "utf8") <= 72;

const publicUser = user => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const publicOrganization = organization => ({
  id: organization._id,
  name: organization.name,
  slug: organization.slug,
  plan: organization.plan,
  timezone: organization.timezone
});

const generateToken = user => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured.");
  return jwt.sign(
    { id: user._id, organizationId: user.organization, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d", issuer: "vetcare" }
  );
};

const makeSlug = name => {
  const base = String(name)
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 36) || "veterinary-shop";
  return `${base}-${crypto.randomBytes(3).toString("hex")}`;
};

// Public registration creates a new isolated shop and its first owner.
exports.registerShop = async (req, res) => {
  let organization;\n  let createdUser;

  try {
    const shopName = String(req.body.shopName || "").trim();
    const name = String(req.body.name || "").trim();
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    if (shopName.length < 2 || shopName.length > 120) {
      return res.status(400).json({ message: "Shop name must contain 2 to 120 characters." });
    }
    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ message: "Your name must contain 2 to 100 characters." });
    }
    if (!emailIsValid(email) || email.length > 254) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (!validPassword(password)) {
      return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
    }
    if (await User.exists({ email })) {
      return res.status(409).json({ message: "An account with this email already exists. Sign in instead." });
    }

    organization = await Organization.create({
      name: shopName,
      slug: makeSlug(shopName),
      plan: "free"
    });

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      organization: organization._id,
      role: "owner"
    });
    createdUser = user;

    organization.owner = user._id;
    await organization.save();

    return res.status(201).json({
      message: "Your VetCare shop has been created.",
      token: generateToken(user),
      user: publicUser(user),
      organization: publicOrganization(organization)
    });
  } catch (error) {
    if (createdUser?._id) {
      await User.deleteOne({ _id: createdUser._id }).catch(() => {});
    }
    if (organization?._id) {
      await Organization.deleteOne({ _id: organization._id }).catch(() => {});
    }
    if (error.code === 11000) {
      return res.status(409).json({ message: "This email or shop identifier is already in use." });
    }
    return res.status(500).json({ message: "We could not create your shop. Please try again." });
  }
};

// Sign in to an existing shop account.
exports.login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !user.isActive) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const organization = await Organization.findOne({
      _id: user.organization,
      status: "active"
    });

    if (!organization) {
      return res.status(403).json({ message: "This shop workspace is unavailable." });
    }

    return res.json({
      message: "Login successful.",
      token: generateToken(user),
      user: publicUser(user),
      organization: publicOrganization(organization)
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to sign in at the moment." });
  }
};

exports.getProfile = async (req, res) => {
  return res.json({
    user: publicUser(req.user),
    organization: publicOrganization(req.organization)
  });
};

exports.logout = async (req, res) => {
  return res.json({ message: "Logout successful. Clear your token on the client." });
};

// Shop owners can provision named employee accounts. Public sign-up cannot
// attach a user to an existing shop; only an authenticated owner can do so.
exports.getMembers = async (req, res) => {
  const members = await User.find({ organization: req.organizationId })
    .select("name email role isActive createdAt")
    .sort({ createdAt: 1 });
  return res.json(members);
};

exports.createMember = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;
    const role = req.body.role;

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ message: "Member name must contain 2 to 100 characters." });
    }
    if (!emailIsValid(email) || email.length > 254) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (!validPassword(password)) {
      return res.status(400).json({ message: "Temporary password must be at least 8 characters and no more than 72 bytes." });
    }
    if (!["manager", "staff"].includes(role)) {
      return res.status(400).json({ message: "Choose Manager or Staff. Owner access cannot be assigned here." });
    }
    if (await User.exists({ email })) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      organization: req.organizationId,
      role
    });

    return res.status(201).json({ message: "Team account created.", user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    return res.status(400).json({ message: "Unable to create this team account." });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const { role, isActive } = req.body;
    const member = await User.findOne({
      _id: req.params.id,
      organization: req.organizationId
    });

    if (!member) return res.status(404).json({ message: "Team member not found." });
    if (member.role === "owner") {
      return res.status(403).json({ message: "The shop owner account cannot be changed here." });
    }
    if (member._id.equals(req.user._id)) {
      return res.status(400).json({ message: "You cannot deactivate or change your own account here." });
    }
    if (role !== undefined && !["manager", "staff"].includes(role)) {
      return res.status(400).json({ message: "Only Manager and Staff roles can be assigned." });
    }
    if (isActive !== undefined && typeof isActive !== "boolean") {
      return res.status(400).json({ message: "isActive must be true or false." });
    }

    if (role !== undefined) member.role = role;
    if (isActive !== undefined) member.isActive = isActive;
    await member.save();

    return res.json({
      message: "Team account updated.",
      user: publicUser(member),
      isActive: member.isActive
    });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update this team account." });
  }
};


// Every member can change their own password after signing in.
exports.changePassword = async (req, res) => {
  try {
    const currentPassword = req.body.currentPassword;
    const newPassword = req.body.newPassword;

    if (!validPassword(newPassword)) {
      return res.status(400).json({ message: "New password must be at least 8 characters and no more than 72 bytes." });
    }

    const user = await User.findOne({
      _id: req.user._id,
      organization: req.organizationId,
      isActive: true
    }).select("+password");

    if (!user || !(await bcrypt.compare(currentPassword || "", user.password))) {
      return res.status(400).json({ message: "Current password is incorrect." });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return res.json({ message: "Password updated successfully." });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update your password." });
  }
};
