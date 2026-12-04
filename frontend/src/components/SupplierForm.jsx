import { useState } from "react";
import Modal from "./Modal";

export default function SupplierForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial || {
      name: "",
      phone: "",
      email: "",
      address: ""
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
      await onSave(form);
      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={initial ? "Edit supplier" : "Add supplier"}
      onClose={onClose}
    >
      <form className="form-grid" onSubmit={submit}>
        <label className="full">
          Supplier name
          <input
            name="name"
            value={form.name}
            onChange={update}
            required
          />
        </label>

        <label>
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={update}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={update}
          />
        </label>

        <label className="full">
          Address
          <input
            name="address"
            value={form.address}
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
            {saving ? "Saving..." : "Save supplier"}
          </button>
        </div>
      </form>
    </Modal>
  );
}