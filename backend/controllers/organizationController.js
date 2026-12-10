const Organization = require("../models/Organization");

exports.getMyOrganization = async (req, res) => {
  return res.json({ organization: req.organization });
};

exports.updateMyOrganization = async (req, res) => {
  const name = String(req.body.name || "").trim();
  if (name.length < 2 || name.length > 120) {
    return res.status(400).json({ message: "Shop name must contain 2 to 120 characters." });
  }

  const organization = await Organization.findByIdAndUpdate(
    req.organizationId,
    { $set: { name } },
    { new: true, runValidators: true }
  ).select("_id name slug plan status timezone");

  if (!organization) {
    return res.status(404).json({ message: "Shop workspace not found." });
  }

  return res.json({ message: "Shop details updated.", organization });
};
