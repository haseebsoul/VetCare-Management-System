import { useMemo } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import "./Operations.css";

export default function StockHistory() {
  const { transactions } = useVetCare();
  const summary = useMemo(() => ({
    total: transactions.length,
    incoming: transactions.filter(transaction => transaction.direction === "IN").length,
    outgoing: transactions.filter(transaction => transaction.direction !== "IN").length
  }), [transactions]);

  return (
    <div className="operations-page">
      <PageHeader title="Stock history" subtitle="Review recorded incoming and outgoing inventory movements." />
      <section className="operations-metrics" aria-label="Stock history overview">
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">▤</span><div className="operations-metric-copy"><span>Total movements</span><strong>{summary.total}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">↙</span><div className="operations-metric-copy"><span>Incoming</span><strong>{summary.incoming}</strong></div></article>
        <article className="operations-metric"><span className="operations-metric-icon" aria-hidden="true">↗</span><div className="operations-metric-copy"><span>Outgoing</span><strong>{summary.outgoing}</strong></div></article>
      </section>
      <section className="panel operations-panel">
        <div className="operations-panel-head"><div><strong>Movement ledger</strong><span>Recorded stock receipts and deductions, in chronological source order.</span></div></div>
        <div className="table-wrap operations-table-wrap">
          <table>
            <thead><tr><th scope="col">Date</th><th scope="col">Product</th><th scope="col">Transaction</th><th scope="col">Batch</th><th scope="col">Direction</th><th scope="col">Quantity</th></tr></thead>
            <tbody>{transactions.map(transaction => (
              <tr key={transaction.id}>
                <td><span className="operations-date">{transaction.date || "—"}</span></td>
                <td><div className="operations-primary-cell"><strong>{transaction.productName || "—"}</strong></div></td>
                <td>{transaction.type || "—"}</td>
                <td><span className="operations-number">{transaction.batchNumber || "—"}</span></td>
                <td><span className={"operations-direction " + (transaction.direction === "IN" ? "" : "is-out")}>{transaction.direction}</span></td>
                <td><span className="operations-number">{transaction.quantity}</span></td>
              </tr>
            ))}</tbody>
          </table>
          {!transactions.length && <div className="operations-empty"><span className="operations-empty-mark" aria-hidden="true">↔</span><strong>No stock movements available</strong><p>When transaction records are supplied by the application, incoming receipts and outgoing stock deductions will appear here.</p></div>}
        </div>
      </section>
    </div>
  );
}
