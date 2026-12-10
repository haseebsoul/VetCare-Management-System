import { useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SaleForm from "../components/SaleForm";
import "./Commercial.css";

export default function Sales() {
  const { sales, products, recordSale } = useVetCare();
  const [open, setOpen] = useState(false);
  const total = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);

  return (
    <main className="commerce-page sales-page">
      <PageHeader
        title="Sales"
        subtitle="Record shop sales and review your sales history."
        action={
          <button
            className="button button-primary"
            type="button"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true">＋</span> Record sale
          </button>
        }
      />

      <section className="commerce-metrics sales-metrics" aria-label="Sales overview">
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">▤</span>
          <div>
            <span>Total recorded sales</span>
            <strong>{sales.length}</strong>
            <small>Transactions in the current sales list</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">Rs.</span>
          <div>
            <span>Total sales value</span>
            <strong>Rs. {total.toLocaleString()}</strong>
            <small>Combined value of listed sales</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">↗</span>
          <div>
            <span>Sales history</span>
            <strong>{sales.length}</strong>
            <small>Recorded transactions</small>
          </div>
        </article>
      </section>

      <section className="commerce-panel">
        <div className="commerce-panel-heading">
          <div>
            <h2>Sales history</h2>
            <p>Review recorded transactions and payment details.</p>
          </div>
          <span className="commerce-count">
            {sales.length} {sales.length === 1 ? "record" : "records"}
          </span>
        </div>

        <div className="table-wrap operations-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Sale ID</th>
                <th scope="col">Date</th>
                <th scope="col">Products</th>
                <th scope="col">Payment</th>
                <th scope="col" className="align-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {sales.map(sale => (
                <tr key={sale.id}>
                  <td><strong>{sale.id}</strong></td>
                  <td>{sale.date}</td>
                  <td>{sale.items.map(item => `${item.productName} × ${item.quantity}`).join(", ")}</td>
                  <td>{sale.paymentMethod}</td>
                  <td className="align-right">Rs. {sale.totalAmount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {!sales.length && (
            <div className="commerce-empty">
              <span className="commerce-empty-mark" aria-hidden="true">↗</span>
              <strong>No sales recorded yet</strong>
              <p>Recorded transactions will appear here.</p>
            </div>
          )}
        </div>
      </section>

      {open && (
        <SaleForm
          products={products}
          onClose={() => setOpen(false)}
          onSave={recordSale}
        />
      )}
    </main>
  );
}
