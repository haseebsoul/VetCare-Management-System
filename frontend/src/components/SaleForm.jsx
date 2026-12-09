import { useState } from "react";
import Modal from "./Modal";

const formatCurrency = value =>
  `Rs. ${Number(value || 0).toLocaleString("en-PK", {
    maximumFractionDigits: 2
  })}`;

export default function SaleForm({ products = [], onClose, onSave }) {
  const [form, setForm] = useState({
    productId: products[0]?.id || "",
    quantity: "1",
    paymentMethod: "Cash"
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const product = products.find(item => item.id === form.productId);
  const available = product
    ? (product.batches || []).reduce(
        (total, batch) => total + Number(batch.quantity || 0),
        0
      )
    : 0;

  const requestedQuantity = Number(form.quantity);
  const saleTotal = requestedQuantity * Number(product?.salePrice || 0);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setError("");
  }

  async function submit(event) {
    event.preventDefault();

    if (!product) {
      setError("Choose a product with available stock.");
      return;
    }

    if (!Number.isSafeInteger(requestedQuantity) || requestedQuantity < 1) {
      setError("Enter a whole-number quantity greater than zero.");
      return;
    }

    if (requestedQuantity > available) {
      setError(`Only ${available} unit(s) are currently available.`);
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSave({
        productId: form.productId,
        quantity: requestedQuantity,
        paymentMethod: form.paymentMethod
      });

      onClose();
    } catch (saveError) {
      setError(saveError.message || "The sale could not be recorded.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Record sale" onClose={saving ? () => {} : onClose}>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">
          Product
          <select
            name="productId"
            value={form.productId}
            onChange={updateField}
            required
            disabled={saving}
          >
            {products.map(item => (
              <option key={item.id} value={item.id}>
                {item.name} · {item.batches?.reduce(
                  (total, batch) => total + Number(batch.quantity || 0),
                  0
                ) || 0} {item.unit || "units"} available
              </option>
            ))}
          </select>
        </label>

        {product && (
          <div className="info-strip full">
            Available stock: <strong>{available} {product.unit}</strong>
            <span aria-hidden="true"> · </span>
            Unit price: <strong>{formatCurrency(product.salePrice)}</strong>
          </div>
        )}

        <label>
          Quantity
          <input
            type="number"
            name="quantity"
            min="1"
            max={available}
            step="1"
            value={form.quantity}
            onChange={updateField}
            required
            disabled={saving || !product}
          />
        </label>

        <label>
          Payment method
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={updateField}
            disabled={saving}
          >
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <div className="total-preview full">
          Sale total <strong>{formatCurrency(saleTotal)}</strong>
        </div>

        {error && (
          <div className="commerce-feedback is-error full" role="alert">
            {error}
          </div>
        )}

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
            type="submit"
            className="button button-primary"
            disabled={saving || !product || available < 1}
          >
            {saving ? "Recording..." : "Save sale"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
