import { useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SupplierForm from "../components/SupplierForm";
import "./Commercial.css";

export default function Suppliers() {
  const { suppliers, saveSupplier, canManage } = useVetCare();
  const [modal, setModal] = useState(null);

  const emailContacts = suppliers.filter(supplier => supplier.email).length;
  const phoneContacts = suppliers.filter(supplier => supplier.phone).length;

  return (
    <main className="commerce-page">
      <PageHeader
        title="Suppliers"
        subtitle="Keep supplier details organised in one place."
        action={canManage ? (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setModal({})}
          >
            <span aria-hidden="true">＋</span> Add supplier
          </button>
        ) : null}
      />

      <section className="commerce-metrics" aria-label="Supplier overview">
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">▤</span>
          <div>
            <span>Total suppliers</span>
            <strong>{suppliers.length}</strong>
            <small>Saved supplier records</small>
          </div>
        </article>
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">@</span>
          <div>
            <span>Email contacts</span>
            <strong>{emailContacts}</strong>
            <small>Suppliers with an email address</small>
          </div>
        </article>
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">☎</span>
          <div>
            <span>Phone contacts</span>
            <strong>{phoneContacts}</strong>
            <small>Suppliers with a phone number</small>
          </div>
        </article>
      </section>

      <section className="commerce-panel">
        <div className="commerce-panel-heading">
          <div>
            <h2>Supplier directory</h2>
            <p>Contact information stored in your VetCare workspace.</p>
          </div>
          <span className="commerce-count">
            {suppliers.length} {suppliers.length === 1 ? "record" : "records"}
          </span>
        </div>

        {suppliers.length > 0 ? (
          <div className="supplier-directory">
            {suppliers.map(supplier => {
              const supplierName = supplier.name || "Unnamed supplier";

              return (
                <article className="supplier-record" key={supplier.id}>
                  <div className="supplier-record-top">
                    <span className="supplier-record-avatar" aria-hidden="true">
                      {supplierName.charAt(0).toUpperCase()}
                    </span>
                    <span className="supplier-record-status">Saved record</span>
                  </div>
                  <h3>{supplierName}</h3>
                  <p className="supplier-record-address">
                    {supplier.address || "Address not provided"}
                  </p>
                  <div className="supplier-record-contacts">
                    <div>
                      <span className="supplier-contact-icon" aria-hidden="true">☎</span>
                      <span>{supplier.phone || "No phone"}</span>
                    </div>
                    <div>
                      <span className="supplier-contact-icon" aria-hidden="true">@</span>
                      <span>{supplier.email || "No email"}</span>
                    </div>
                  </div>
                  {canManage && <button
                    className="button button-light button-small supplier-edit-button"
                    type="button"
                    aria-label={`Edit ${supplierName} details`}
                    onClick={() => setModal(supplier)}
                  >
                    Edit details
                  </button>}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="commerce-empty">
            <span className="commerce-empty-mark" aria-hidden="true">▤</span>
            <strong>No suppliers added yet</strong>
            <p>Add a supplier to keep business and contact details available while managing stock.</p>
            {canManage && <button
              className="button button-primary"
              type="button"
              onClick={() => setModal({})}
            >
              Add your first supplier
            </button>}
          </div>
        )}
      </section>

      {modal && canManage && (
        <SupplierForm
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={saveSupplier}
        />
      )}
    </main>
  );
}
