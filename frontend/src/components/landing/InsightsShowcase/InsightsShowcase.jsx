import "./InsightsShowcase.css";

const reportSections = ["Products", "Inventory", "Low stock", "Sales view"];
const bars = [38, 58, 46, 74, 55, 88, 66, 94, 61, 79, 52, 70];

export default function InsightsShowcase() {
  return (
    <section className="insights-showcase" id="insights" aria-labelledby="insights-label insights-title">
      <div className="insights-copy">
        <p className="landing-section-kicker" id="insights-label"><span>06</span> DASHBOARD &amp; REPORTS</p>
        <h2 id="insights-title">See the shape<br />of your <em>shop.</em></h2>
        <p>Bring the catalogue, inventory, low-stock checks, and available report views into one place you can scan at a glance.</p>
        <div className="insights-index">
          {reportSections.map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>)}
        </div>
      </div>
      <div className="insights-dashboard" aria-label="Illustrative dashboard and reports preview">
        <div className="insights-dashboard-head"><div><span>VETCARE / OVERVIEW</span><b>Shop overview</b></div><span className="insights-dashboard-avatar">A</span></div>
        <div className="insights-dashboard-stats">
          <div><span>PRODUCT CATALOGUE</span><b>Products</b><small>Organized for quick reference</small></div>
          <div><span>INVENTORY</span><b>Stock levels</b><small>Available and minimum</small></div>
          <div className="insights-attention"><span>ATTENTION</span><b>Low stock</b><small>Review items below minimum</small></div>
        </div>
        <div className="insights-chart">
          <div className="insights-chart-heading"><span><b>Report overview</b><small>Illustrative interface preview</small></span><i>REPORTS</i></div>
          <div className="insights-chart-grid" aria-hidden="true">{bars.map((height, index) => <span className={index === 7 ? "is-highlight" : ""} key={index} style={{ height: height + "%" }} />)}</div>
          <div className="insights-chart-labels"><span>PRODUCTS</span><span>INVENTORY</span><span>LOW STOCK</span><span>SALES VIEW</span></div>
        </div>
        <p className="insights-disclaimer">Illustrative sample interface. No live metrics or sales figures are shown.</p>
      </div>
    </section>
  );
}
