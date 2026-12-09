import PageHeader from "../components/PageHeader";
import "./Commercial.css";

export default function Sales() {
  return (
    <main className="commerce-page sales-page">
      <PageHeader
        title="Sales"
        subtitle="Review recorded transactions and track shop revenue."
      />

      <section className="sales-connection-notice" role="status">
        <span className="sales-notice-icon" aria-hidden="true">!</span>
        <div>
          <strong>Sales data connection required</strong>
          <p>
            This frontend screen is not yet connected to a sales history endpoint
            or a working sale-saving handler. Sales figures and transaction
            records are therefore not displayed as live data.
          </p>
        </div>
      </section>

      <section className="commerce-metrics sales-metrics" aria-label="Sales overview">
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">▤</span>
          <div>
            <span>Recorded sales</span>
            <strong className="sales-metric-unavailable">Not connected</strong>
            <small>Sales records have not been loaded</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">Rs.</span>
          <div>
            <span>Total sales value</span>
            <strong className="sales-metric-unavailable">Not available</strong>
            <small>Revenue cannot be calculated yet</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">↗</span>
          <div>
            <span>Transaction history</span>
            <strong className="sales-metric-unavailable">Not loaded</strong>
            <small>Awaiting frontend API integration</small>
          </div>
        </article>
      </section>

      <section className="commerce-panel">
        <div className="commerce-panel-heading">
          <div>
            <h2>Sales history</h2>
            <p>Completed transactions will appear here when the sales data source is connected.</p>
          </div>
          <span className="commerce-count is-pending">Integration pending</span>
        </div>

        <div className="commerce-empty sales-empty">
          <span className="commerce-empty-mark" aria-hidden="true">↗</span>
          <strong>Sales history is not connected</strong>
          <p>
            The current frontend context does not fetch sales records or expose
            the save-sale function. No sample transactions are being shown.
          </p>
        </div>
      </section>
    </main>
  );
}
