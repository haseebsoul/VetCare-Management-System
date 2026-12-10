import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import "./Operations.css";

export default function Inventory() {
  const { products, loading, error } = useVetCare();
  const rows = products.map(product => {
    // Keep the original inventory quantity and minimum-level comparison.
    const qty = product.batches.reduce((total, batch) => total + batch.quantity, 0);
    const minimum = product.minStockLevel;
    return { ...product, available: qty, minimum, low: qty <= product.minStockLevel };
  });
  const lowCount = rows.filter(product => product.low).length;
  const totalUnits = rows.reduce((total, product) => total + product.available, 0);

  return (
    <div className="operations-page">
      <PageHeader title="Inventory" subtitle="Monitor available quantities and replenishment levels across your catalogue." />
      <section className="operations-metrics" aria-label="Inventory overview">
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">▤</span><div className="operations-metric-copy"><span>Tracked products</span><strong>{rows.length}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">▦</span><div className="operations-metric-copy"><span>Available units</span><strong>{totalUnits.toLocaleString()}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">⌁</span><div className="operations-metric-copy"><span>At or below minimum</span><strong>{lowCount}</strong></div></article>
      </section>
      {loading && <p className="operations-feedback">Loading inventory records...</p>}
      {error && <p className="operations-feedback is-error" role="alert">{error}</p>}
      <section className="panel operations-panel">
        <div className="operations-panel-head"><div><strong>Stock overview</strong><span>Available quantities are calculated from recorded stock batches.</span></div></div>
        <div className="table-wrap operations-table-wrap">
          <table>
            <thead><tr><th scope="col">Product</th><th scope="col">Category</th><th scope="col">Available</th><th scope="col">Minimum level</th><th scope="col">Status</th></tr></thead>
            <tbody>{rows.map(product => (
              <tr key={product.id}>
                <td><div className="operations-primary-cell"><strong>{product.name}</strong><small>{product.brand || product.type || "Catalogue item"}</small></div></td>
                <td>{product.category || "—"}</td>
                <td><span className={"operations-quantity " + (product.low ? "is-low" : "")}><i className="operations-quantity-dot" aria-hidden="true" /><strong>{product.available} {product.unit || "units"}</strong></span></td>
                <td><span className="operations-number">{product.minimum} {product.unit || "units"}</span></td>
                <td><span className={"badge " + (product.low ? "badge-warning" : "badge-success")}>{product.low ? "Low stock" : "In stock"}</span></td>
              </tr>
            ))}</tbody>
          </table>
          {!loading && rows.length === 0 && <div className="operations-empty"><span className="operations-empty-mark" aria-hidden="true">▦</span><strong>No inventory records yet</strong><p>Add products and receive stock batches to see available quantities here.</p></div>}
        </div>
      </section>
    </div>
  );
}
