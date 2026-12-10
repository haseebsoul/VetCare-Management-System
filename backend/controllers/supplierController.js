const Supplier = require("../models/Supplier");

const allowedFields = ["name", "phone", "email", "address", "notes"];
const pickSupplierFields = body => Object.fromEntries(
  allowedFields
    .filter(field => Object.prototype.hasOwnProperty.call(body, field))
    .map(field => [field, body[field]])
);

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find({ organization: req.organizationId })
      .sort({ createdAt: -1 });
    return res.json(suppliers);
  } catch (error) {
    return res.status(500).json({ message: "Unable to load this shop's suppliers." });
  }
};

exports.createSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.create({
      ...pickSupplierFields(req.body),
      organization: req.organizationId
    });

    return res.status(201).json({
      message: "Supplier created successfully",
      supplier
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findOneAndUpdate(
      { _id: req.params.id, organization: req.organizationId },
      { $set: pickSupplierFields(req.body) },
      { new: true, runValidators: true }
    );

    if (!supplier) return res.status(404).json({ message: "Supplier not found." });

    return res.json({ message: "Supplier updated successfully", supplier });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findOneAndDelete({
      _id: req.params.id,
      organization: req.organizationId
    });

    if (!supplier) return res.status(404).json({ message: "Supplier not found." });
    return res.json({ message: "Supplier deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete this supplier." });
  }
};
