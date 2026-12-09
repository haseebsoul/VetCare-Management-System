import "./InsightsShowcase.css";

const reportSections = ["Products", "Inventory", "Low stock", "Sales view"];

export default function InsightsShowcase() {
  return (
    <section className="insights-showcase" id="insights" aria-labelledby="insights-label insights-title">
      <div className="insights-copy">
        <p className="landing-section-kicker" id="insights-label"><span>06</span> DASHBOARD &amp; REPORTS</p>
        <h2 id="insights-title">See the shape<br />of your <em>shop.</em></h2>
        <p>The workspace brings the same catalogue, stock checks, supplier records, and sales history shown throughout VetCare into one practical overview.</p>
        <div className="insights-index">
          {reportSections.map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>)}
        </div>
      </div>

      <div className="insights-preview-wrap" role="group" aria-label="Illustrative VetCare dashboard preview">
        <div className="insights-dashboard" role="group" aria-label="Illustrative dashboard and reports preview">
          <div className="insights-dashboard-head">
            <div><span>SHOP WORKSPACE</span><b>Dashboard</b></div>
            <span className="insights-dashboard-avatar" aria-hidden="true">VC</span>
          </div>
          <div className="insights-dashboard-stats">
            <div><span>TOTAL PRODUCTS</span><b>Catalogue</b><small>Live shop data after sign-in</small></div>
            <div><span>TOTAL STOCK UNITS</span><b>Inventory</b><small>Quantities across batches</small></div>
            <div><span>LOW STOCK ITEMS</span><b>Stock alerts</b><small>Based on your minimum levels</small></div>
            <div><span>TODAY'S SALES</span><b>Sales summary</b><small>Recorded transactions</small></div>
          </div>
          <div className="insights-dashboard-panels">
            <section className="insights-preview-panel">
              <div className="insights-preview-panel-heading"><span><b>Low stock alerts</b><small>Products that need attention</small></span><i>INVENTORY</i></div>
              <div className="insights-preview-empty"><span className="insights-preview-dot" /><span>Your stock alerts appear here after sign-in.</span></div>
              <div className="insights-preview-empty"><span className="insights-preview-dot muted-dot" /><span>Product quantities stay connected to batches.</span></div>
            </section>
            <section className="insights-preview-panel insights-preview-snapshot">
              <div className="insights-preview-panel-heading"><span><b>Shop snapshot</b><small>Workspace records</small></span></div>
              {["Medicines", "Animal feed", "Supplements", "Suppliers", "Sales records"].map(item => <div className="insights-snapshot-line" key={item}><span>{item}</span><b>—</b></div>)}
            </section>
          </div>
          <section className="insights-preview-sales">
            <div className="insights-preview-panel-heading"><span><b>Recent sales</b><small>Latest recorded transactions</small></span><i>SALES</i></div>
            <div className="insights-sales-columns"><span>SALE ID</span><span>DATE</span><span>ITEMS</span><span>PAYMENT</span><span>TOTAL</span></div>
            <p>Recent transactions from your connected shop appear here.</p>
          </section>
          <p className="insights-disclaimer">Interface layout follows the existing dashboard. Values are intentionally not fabricated.</p>
        </div>
      </div>

      <div className="insights-dark-note">
        <span className="insights-dark-mark" aria-hidden="true"><i /><i /><i /></span>
        <div><span>THE WORK BEHIND THE WORK</span><b>Clear records support better care.</b></div>
        <p>From receiving a batch to reviewing a sale, keep the details of the shop connected and easy to follow.</p>
      </div>
    </section>
  );
}
