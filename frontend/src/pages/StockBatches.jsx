import { useMemo, useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import StockBatchForm from "../components/StockBatchForm";
import "./Operations.css";

export default function StockBatches() {
  const { products, suppliers, addStock, loading, error, canManage } = useVetCare();
  const [open, setOpen] = useState(false);
  const rows = useMemo(() => products.flatMap(product =>
    (product.batches || []).map(batch => ({ ...batch, productName: product.name, unit: product.unit }))
  ), [products]);
  const expiredCount = rows.filter(batch => batch.expiryDate && new Date(batch.expiryDate) < new Date()).length;
  const totalRemaining = rows.reduce((total, batch) => total + Number(batch.quantity || 0), 0);

  return (
    <div className="operations-page">
      <PageHeader title="Stock batches" subtitle="Trace received stock by product, batch number, remaining quantity and expiry date." action={canManage ? <button className="button button-primary" onClick={() => setOpen(true)} disabled={products.length === 0}>＋ Receive stock</button> : null} />
      <section className="operations-metrics" aria-label="Stock batch overview">
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">▤</span><div className="operations-metric-copy"><span>Recorded batches</span><strong>{rows.length}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">▦</span><div className="operations-metric-copy"><span>Units remaining</span><strong>{totalRemaining.toLocaleString()}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">⌁</span><div className="operations-metric-copy"><span>Expired batches</span><strong>{expiredCount}</strong></div></article>
      </section>
      {loading && <p className="operations-feedback">Loading stock data...</p>}
      {error && <p className="operations-feedback is-error" role="alert">{error}</p>}
      <section className="panel operations-panel">
        <div className="operations-panel-head"><div><strong>Batch register</strong><span>Each row represents a recorded stock batch.</span></div></div>
        <div className="table-wrap operations-table-wrap">
          <table>
            <thead><tr><th scope="col">Product</th><th scope="col">Batch number</th><th scope="col">Remaining</th><th scope="col">Expiry date</th><th scope="col">Status</th></tr></thead>
            <tbody>{rows.map(batch => {
              const expired = batch.expiryDate && new Date(batch.expiryDate) < new Date();
              return <tr key={batch.id}>
                <td><div className="operations-primary-cell"><strong>{batch.productName}</strong><small>{batch.unit || "Stock item"}</small></div></td>
                <td><span className="operations-number">{batch.batchNumber || "—"}</span></td>
                <td><span className="operations-number">{batch.quantity} {batch.unit}</span></td>
                <td><span className="operations-date">{batch.expiryDate ? new Date(batch.expiryDate).toLocaleDateString() : "Not specified"}</span></td>
                <td><span className={"badge " + (expired ? "badge-danger" : "badge-success")}>{expired ? "Expired" : "Recorded"}</span></td>
              </tr>;
            })}</tbody>
          </table>
          {!loading && rows.length === 0 && <div className="operations-empty"><span className="operations-empty-mark" aria-hidden="true">▤</span><strong>No stock batches recorded</strong><p>Receive stock to create your first batch record and track its expiry.</p></div>}
        </div>
      </section>
      {open && canManage && <StockBatchForm products={products} suppliers={suppliers} onClose={() => setOpen(false)} onSave={addStock} />}
    </div>
  );
}
