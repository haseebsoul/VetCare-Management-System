import { useMemo, useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SupplierForm from "../components/SupplierForm";
import "./Commercial.css";

export default function Suppliers() {
  const { suppliers = [], saveSupplier, loading, error } = useVetCare();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");

  const supplierList = useMemo(
    () => (Array.isArray(suppliers) ? suppliers : []),
    [suppliers]
  );

  const filteredSuppliers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return supplierList
      .filter(supplier => {
        if (!query) return true;

        return [
          supplier.name,
          supplier.phone,
          supplier.email,
          supplier.address
        ]
          .filter(Boolean)
          .some(value => String(value).toLowerCase().includes(query));
      })
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
  }, [supplierList, search]);

  const emailContacts = supplierList.filter(supplier => supplier.email).length;
  const phoneContacts = supplierList.filter(supplier => supplier.phone).length;

  return (
    <main className="commerce-page">
      <PageHeader
        title="Suppliers"
        subtitle="Keep supplier details organised in one place."
        action={
          <button
            className="button button-primary"
            type="button"
            onClick={() => setModal({})}
          >
            <span aria-hidden="true">＋</span> Add supplier
          </button>
        }
      />

      <section className="commerce-metrics" aria-label="Supplier overview">
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">▤</span>
          <div>
            <span>Total suppliers</span>
            <strong>{supplierList.length}</strong>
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
            {supplierList.length} {supplierList.length === 1 ? "record" : "records"}
          </span>
        </div>

        <div className="commerce-toolbar">
          <label className="commerce-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search name, phone, email or address"
              aria-label="Search suppliers"
            />
          </label>
        </div>

        {error && (
          <div className="commerce-feedback is-error" role="alert">
            {error}
          </div>
        )}

        {loading && supplierList.length === 0 ? (
          <div className="commerce-empty">
            <span className="commerce-empty-mark" aria-hidden="true">…</span>
            <strong>Loading suppliers</strong>
            <p>Retrieving supplier records from the database.</p>
          </div>
        ) : filteredSuppliers.length > 0 ? (
          <div className="supplier-directory">
            {filteredSuppliers.map(supplier => {
              const supplierName = supplier.name || "Unnamed supplier";

              return (
                <article className="supplier-record" key={supplier.id || supplier._id || supplierName}>
                  <div className="supplier-record-top">
                    <span className="supplier-record-avatar" aria-hidden="true">
                      {supplierName.charAt(0).toUpperCase()}
                    </span>
                    <span className="supplier-record-status">Saved record</span>
                  </div>

                  <h3>{supplierName}</h3>
                  <p className="supplier-record-address">
                    {supplier.address || "No address provided"}
                  </p>

                  <div className="supplier-record-contacts">
                    <div>
                      <span className="supplier-contact-icon" aria-hidden="true">☎</span>
                      <span>{supplier.phone || "Phone not provided"}</span>
                    </div>
                    <div>
                      <span className="supplier-contact-icon" aria-hidden="true">@</span>
                      <span>{supplier.email || "Email not provided"}</span>
                    </div>
                  </div>

                  <button
                    className="button button-light button-small supplier-edit-button"
                    type="button"
                    aria-label={`Edit ${supplierName} details`}
                    onClick={() => setModal(supplier)}
                  >
                    Edit details
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="commerce-empty">
            <span className="commerce-empty-mark" aria-hidden="true">▤</span>
            <strong>{search ? "No matching suppliers" : "No suppliers added yet"}</strong>
            <p>
              {search
                ? "Try a different search term or clear the search field."
                : "Add a supplier to keep business and contact details available while managing stock."}
            </p>
            {!search && (
              <button
                className="button button-primary"
                type="button"
                onClick={() => setModal({})}
              >
                Add your first supplier
              </button>
            )}
          </div>
        )}
      </section>

      {modal && (
        <SupplierForm
          initial={modal.id || modal._id ? modal : null}
          onClose={() => setModal(null)}
          onSave={saveSupplier}
        />
      )}
    </main>
  );
}
