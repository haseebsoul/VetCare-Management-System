import { useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import StockBatchForm from "../components/StockBatchForm";

export default function StockBatches() {
  const { products, suppliers, addStock, loading, error } = useVetCare();
  const [open, setOpen] = useState(false);

  const rows = products.flatMap(product =>
    (product.batches || []).map(batch => ({
      ...batch,
      productName: product.name,
      unit: product.unit
    }))
  );

  return (
    <>
      <PageHeader
        title="Stock batches"
        subtitle="Track received batches, quantities and expiry dates."
        action={
          <button
            className="button button-primary"
            onClick={() => setOpen(true)}
            disabled={products.length === 0}
          >
            + Receive stock
          </button>
        }
      />

      {loading && <p className="muted">Loading stock data...</p>}
      {error && <p className="error-text">{error}</p>}

      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Batch number</th>
                <th>Remaining</th>
                <th>Expiry date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {rows.map(batch => {
                const expired =
                  batch.expiryDate &&
                  new Date(batch.expiryDate) < new Date();

                return (
                  <tr key={batch.id}>
                    <td><strong>{batch.productName}</strong></td>
                    <td>{batch.batchNumber}</td>
                    <td>{batch.quantity} {batch.unit}</td>
                    <td>
                      {batch.expiryDate
                        ? new Date(batch.expiryDate).toLocaleDateString()
                        : "Not specified"}
                    </td>
                    <td>
                      <span className={`badge ${expired ? "badge-danger" : "badge-success"}`}>
                        {expired ? "Expired" : "Recorded"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {!loading && rows.length === 0 && (
            <div className="empty-state">No stock batches found.</div>
          )}
        </div>
      </section>

      {open && (
        <StockBatchForm
          products={products}
          suppliers={suppliers}
          onClose={() => setOpen(false)}
          onSave={addStock}
        />
      )}
    </>
  );
}