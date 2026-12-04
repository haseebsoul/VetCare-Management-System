import { useState } from "react";
import Modal from "./Modal";

export default function StockBatchForm({
  products,
  suppliers,
  onClose,
  onSave
}) {
  const [form, setForm] = useState({
    productId: products[0]?.id || "",
    supplierId: "",
    quantity: 1,
    batchNumber: "",
    purchasePrice: "",
    expiryDate: ""
  });

  const [saving, setSaving] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await onSave(form);
      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Receive stock" onClose={onClose}>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">
          Product
          <select
            name="productId"
            value={form.productId}
            onChange={update}
            required
          >
            {products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>

        <label className="full">
          Supplier
          <select
            name="supplierId"
            value={form.supplierId}
            onChange={update}
          >
            <option value="">No supplier selected</option>
            {suppliers.map(supplier => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Quantity received
          <input
            type="number"
            min="1"
            step="1"
            name="quantity"
            value={form.quantity}
            onChange={update}
            required
          />
        </label>

        <label>
          Purchase price per unit
          <input
            type="number"
            min="0"
            step="0.01"
            name="purchasePrice"
            value={form.purchasePrice}
            onChange={update}
            required
          />
        </label>

        <label>
          Batch number
          <input
            name="batchNumber"
            value={form.batchNumber}
            onChange={update}
            required
          />
        </label>

        <label>
          Expiry date
          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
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
            disabled={saving || products.length === 0}
          >
            {saving ? "Saving..." : "Add stock"}
          </button>
        </div>
      </form>
    </Modal>
  );
}