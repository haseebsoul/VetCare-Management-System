import { useState } from "react";
import Modal from "./Modal";

export default function ProductForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial || {
      name: "",
      category: "Medicine",
      type: "",
      brand: "",
      unit: "Bottle",
      purchasePrice: "",
      salePrice: "",
      minStockLevel: 5
    }
  );

  const [saving, setSaving] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await onSave({
        ...form,
        purchasePrice: Number(form.purchasePrice),
        salePrice: Number(form.salePrice),
        minStockLevel: Number(form.minStockLevel)
      });

      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={initial ? "Edit product" : "Add product"}
      onClose={onClose}
    >
      <form className="form-grid" onSubmit={submit}>
        <label className="full">
          Product name
          <input
            name="name"
            value={form.name}
            onChange={update}
            required
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={form.category}
            onChange={update}
          >
            <option>Medicine</option>
            <option>Animal Feed</option>
            <option>Supplement</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Type
          <input
            name="type"
            value={form.type}
            onChange={update}
            placeholder="Injection, powder..."
          />
        </label>

        <label>
          Brand
          <input
            name="brand"
            value={form.brand}
            onChange={update}
          />
        </label>

        <label>
          Unit
          <input
            name="unit"
            value={form.unit}
            onChange={update}
            required
            placeholder="Bottle, bag, pack"
          />
        </label>

        <label>
          Purchase price
          <input
            type="number"
            min="0"
            name="purchasePrice"
            value={form.purchasePrice}
            onChange={update}
            required
          />
        </label>

        <label>
          Sale price
          <input
            type="number"
            min="0"
            name="salePrice"
            value={form.salePrice}
            onChange={update}
            required
          />
        </label>

        <label>
          Minimum stock level
          <input
            type="number"
            min="0"
            name="minStockLevel"
            value={form.minStockLevel}
            onChange={update}
          />
        </label>

        <div className="form-actions full">
          <button
            type="button"
            className="button button-light"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            className="button button-primary"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save product"}
          </button>
        </div>
      </form>
    </Modal>
  );
}