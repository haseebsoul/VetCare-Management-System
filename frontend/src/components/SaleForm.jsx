import { useState } from "react";
import Modal from "./Modal";

export default function SaleForm({ products, onClose, onSave }) {
  const [form, setForm] = useState({
    productId: products[0]?.id || "",
    quantity: 1,
    paymentMethod: "Cash"
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const product = products.find(item => item.id === form.productId);
  const available = product?.batches.reduce((total, batch) => total + batch.quantity, 0) || 0;

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (requestError) {
      setError(requestError.message || "Unable to record this sale.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Record sale" onClose={onClose}>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">Product
          <select value={form.productId} onChange={event => setForm({ ...form, productId: event.target.value })} required>
            {products.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <div className="info-strip full">
          Available stock: <strong>{available} {product?.unit}</strong> · Unit price: <strong>Rs. {product?.salePrice}</strong>
        </div>
        <label>Quantity
          <input type="number" min="1" max={available} value={form.quantity} onChange={event => setForm({ ...form, quantity: event.target.value })} required />
        </label>
        <label>Payment method
          <select value={form.paymentMethod} onChange={event => setForm({ ...form, paymentMethod: event.target.value })}>
            <option>Cash</option><option>Card</option><option>Other</option>
          </select>
        </label>
        <div className="total-preview full">Sale total <strong>Rs. {(Number(form.quantity) * (product?.salePrice || 0)).toLocaleString()}</strong></div>
        {error && <p className="error-text full" role="alert">{error}</p>}
        <div className="form-actions full">
          <button type="button" className="button button-light" onClick={onClose} disabled={saving}>Cancel</button>
          <button className="button button-primary" disabled={saving || !products.length}>{saving ? "Saving…" : "Save sale"}</button>
        </div>
      </form>
    </Modal>
  );
}
