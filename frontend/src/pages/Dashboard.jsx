import { Link } from "react-router-dom";
import { useVetCare } from "../context/VetCareContext";
import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";
import "./Dashboard.css";

export default function Dashboard() {
  const { products, suppliers, sales, totalStock, loading, error } = useVetCare();
  const lowStock = products.filter(
    product => product.batches.reduce((quantity, batch) => quantity + batch.quantity, 0) <= product.minStockLevel
  );
  const today = new Date().toISOString().slice(0, 10);
  const todaySales = sales
    .filter(sale => sale.date === today)
    .reduce((amount, sale) => amount + sale.totalAmount, 0);

  const snapshot = [
    { label: "Medicines", value: products.filter(product => product.category === "Medicine").length },
    { label: "Animal feed", value: products.filter(product => product.category === "Animal Feed").length },
    { label: "Supplements", value: products.filter(product => product.category === "Supplement").length },
    { label: "Suppliers", value: suppliers.length },
    { label: "Sales records", value: sales.length }
  ];

  return (
    <div className="dashboard-page">
      <PageHeader
        title="Dashboard"
        subtitle="A current view of your catalogue, stock, and recorded sales."
        action={(
          <div className="dashboard-header-actions">
            <Link className="button button-light" to="/products">Open catalogue</Link>
            <Link className="button button-primary" to="/inventory">Review inventory</Link>
          </div>
        )}
      />

      {loading && (
        <section className="dashboard-loading" role="status" aria-live="polite">
          <span className="dashboard-visually-hidden">Loading dashboard data</span>
          <div className="dashboard-skeleton-grid" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => <span className="dashboard-skeleton-stat" key={index} />)}
          </div>
          <div className="dashboard-skeleton-panels" aria-hidden="true">
            <span />
            <span />
          </div>
        </section>
      )}

      {!loading && error && (
        <div className="dashboard-error" role="alert">
          <span className="dashboard-error-mark" aria-hidden="true">!</span>
          <div>
            <strong>Shop data could not be loaded</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && (
        <>
          <section className="stats-grid dashboard-stats" aria-label="Shop summary">
            <StatCard label="Total products" value={products.length} helper="In your catalogue" icon="01" />
            <StatCard label="Total stock units" value={totalStock.toLocaleString()} helper="Across all batches" icon="02" tone="blue" />
            <StatCard label="Low stock items" value={lowStock.length} helper="At or below minimum level" icon="!" tone="orange" />
            <StatCard label="Today's sales" value={`Rs. ${todaySales.toLocaleString()}`} helper={`${sales.length} recorded sales total`} icon="Rs" tone="purple" />
          </section>

          <div className="dashboard-overview-grid">
            <section className="panel dashboard-panel dashboard-low-stock">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-section-label">STOCK ATTENTION</span>
                  <h2>Low stock alerts</h2>
                  <p>Products at or below their minimum level.</p>
                </div>
                <Link to="/inventory" className="dashboard-panel-link">View inventory <span aria-hidden="true">&rarr;</span></Link>
              </div>

              {lowStock.length > 0 ? (
                <ul className="dashboard-alert-list">
                  {lowStock.map(product => {
                    const quantity = product.batches.reduce((sum, batch) => sum + batch.quantity, 0);
                    return (
                      <li className="dashboard-alert-row" key={product.id}>
                        <div className="dashboard-alert-product">
                          <span className="dashboard-alert-indicator" aria-hidden="true" />
                          <span>
                            <strong>{product.name}</strong>
                            <small>{product.category}</small>
                          </span>
                        </div>
                        <span className="badge badge-warning dashboard-quantity-badge">
                          {quantity.toLocaleString()} left
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="dashboard-empty dashboard-stock-empty">
                  <span className="dashboard-empty-mark" aria-hidden="true">OK</span>
                  <div>
                    <strong>Stock levels look clear</strong>
                    <p>All products are above their minimum stock level.</p>
                  </div>
                </div>
              )}
            </section>

            <section className="panel dashboard-panel dashboard-snapshot">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-section-label">YOUR SHOP</span>
                  <h2>Shop snapshot</h2>
                  <p>Records currently in your workspace.</p>
                </div>
              </div>
              <dl className="dashboard-snapshot-list">
                {snapshot.map(item => (
                  <div className="dashboard-snapshot-row" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value.toLocaleString()}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <section className="panel dashboard-panel dashboard-sales">
            <div className="dashboard-panel-heading dashboard-sales-heading">
              <div>
                <span className="dashboard-section-label">TRANSACTIONS</span>
                <h2>Recent sales</h2>
                <p>Latest recorded transactions from this workspace.</p>
              </div>
              <Link to="/sales" className="dashboard-panel-link">Open sales <span aria-hidden="true">&rarr;</span></Link>
            </div>
            {sales.length > 0 ? (
              <div className="table-wrap dashboard-sales-table-wrap">
                <table className="dashboard-sales-table" aria-label="Recent sales">
                  <thead>
                    <tr>
                      <th scope="col">Sale ID</th>
                      <th scope="col">Date</th>
                      <th scope="col">Items</th>
                      <th scope="col">Payment</th>
                      <th scope="col" className="align-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.slice(0, 5).map(sale => (
                      <tr key={sale.id}>
                        <td className="dashboard-sale-id">{sale.id}</td>
                        <td>{sale.date}</td>
                        <td className="dashboard-sale-items">{sale.items.map(item => item.productName).join(", ")}</td>
                        <td>{sale.paymentMethod}</td>
                        <td className="align-right dashboard-sale-total">Rs. {sale.totalAmount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="dashboard-sales-empty-state">
                <strong>No recorded sales</strong>
                <span>No transaction records are available to show.</span>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
