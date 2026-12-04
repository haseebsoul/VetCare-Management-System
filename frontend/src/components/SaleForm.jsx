import { useState } from "react";
import Modal from "./Modal";

export default function SaleForm({ products, onClose, onSave }) {
  const [form, setForm] = useState({ productId: products[0]?.id || "", quantity: 1, paymentMethod: "Cash" });
  const product = products.find(p => p.id === form.productId);
  const available = product?.batches.reduce((n, b) => n + b.quantity, 0) || 0;
  function submit(e) { e.preventDefault(); if (!onSave(form)) alert("Insufficient stock or invalid quantity."); else onClose(); }
  return <Modal title="Record sale" onClose={onClose}><form className="form-grid" onSubmit={submit}>
    <label className="full">Product<select value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    <div className="info-strip full">Available stock: <strong>{available} {product?.unit}</strong> · Unit price: <strong>Rs. {product?.salePrice}</strong></div>
    <label>Quantity<input type="number" min="1" max={available} value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} required /></label>
    <label>Payment method<select value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })}><option>Cash</option><option>Card</option><option>Other</option></select></label>
    <div className="total-preview full">Sale total <strong>Rs. {(Number(form.quantity) * (product?.salePrice || 0)).toLocaleString()}</strong></div>
    <div className="form-actions full"><button type="button" className="button button-light" onClick={onClose}>Cancel</button><button className="button button-primary">Save sale</button></div>
  </form></Modal>;
}
