import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import "./Reports.css";

const reportCategories = ["Medicine", "Animal Feed", "Supplement", "Other"];

export default function Reports() {
  const { products, sales, totalStock } = useVetCare();

  const salesTotal = sales.reduce((total, sale) => total + sale.totalAmount, 0);
  const expired = products
    .flatMap(product => product.batches)
    .filter(batch => batch.expiryDate && new Date(batch.expiryDate) < new Date())
    .length;

  return (
    <main className="reports-page">
      <PageHeader
        title="Reports"
        subtitle="A clear overview of sales and inventory across your shop."
      />

      <section className="reports-overview" aria-label="Shop performance summary">
        <article className="reports-metric reports-metric-revenue">
          <span className="reports-metric-icon" aria-hidden="true">Rs.</span>
          <div className="reports-metric-copy">
            <span className="reports-metric-label">Sales value</span>
            <strong>Rs. {salesTotal.toLocaleString()}</strong>
            <small>{sales.length ? "Based on records currently available" : "No sales records are loaded in this view"}</small>
          </div>
        </article>

        <article className="reports-metric">
          <span className="reports-metric-icon" aria-hidden="true">▦</span>
          <div className="reports-metric-copy">
            <span className="reports-metric-label">Stock units</span>
            <strong>{totalStock.toLocaleString()}</strong>
            <small>Across all products</small>
          </div>
        </article>

        <article className="reports-metric">
          <span className="reports-metric-icon" aria-hidden="true">□</span>
          <div className="reports-metric-copy">
            <span className="reports-metric-label">Products</span>
            <strong>{products.length.toLocaleString()}</strong>
            <small>In product catalogue</small>
          </div>
        </article>

        <article className="reports-metric reports-metric-expired">
          <span className="reports-metric-icon" aria-hidden="true">!</span>
          <div className="reports-metric-copy">
            <span className="reports-metric-label">Expired batches</span>
            <strong>{expired.toLocaleString()}</strong>
            <small>Based on current date</small>
          </div>
        </article>
      </section>

      <section className="reports-panel" aria-labelledby="reports-category-title">
        <header className="reports-panel-heading">
          <div>
            <span className="reports-section-eyebrow">CATALOGUE MIX</span>
            <h2 id="reports-category-title">Category summary</h2>
            <p>Product records grouped by their saved category.</p>
          </div>
          <span className="reports-panel-total">
            {products.length.toLocaleString()} products
          </span>
        </header>

        <div className="reports-category-list">
          {reportCategories.map(category => (
            <div className="reports-category-row" key={category}>
              <span className="reports-category-mark" aria-hidden="true">•</span>
              <span className="reports-category-name">{category}</span>
              <strong>
                {products.filter(product => product.category === category).length}
                <small> products</small>
              </strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
