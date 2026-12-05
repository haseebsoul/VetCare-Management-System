import "./OperationsShowcase.css";

export default function OperationsShowcase() {
  return (
    <section className="operations-showcase" id="operations" aria-labelledby="operations-label operations-title">
      <div className="operations-heading">
        <p className="landing-section-kicker" id="operations-label"><span>05</span> PEOPLE &amp; DAILY MOVEMENT</p>
        <h2 id="operations-title">A little more order<br />behind the <em>counter.</em></h2>
        <p>Keep supplier information close to incoming stock, and product records close to everyday shop activity.</p>
      </div>
      <div className="operations-scene" aria-label="Illustrative supplier and stock movement preview">
        <div className="operations-scene-top"><span>SHOP RECORDS</span><span>ILLUSTRATIVE VIEW</span></div>
        <div className="operations-flow">
          <article className="operations-supplier">
            <span className="operations-card-kicker">SUPPLIER</span>
            <span className="operations-avatar">N</span>
            <h3>Northfield Animal Health</h3>
            <p>Supplier details kept together with incoming stock.</p>
            <div className="operations-supplier-meta"><span>PRODUCTS SUPPLIED</span><b>Medicines · Nutrition</b></div>
            <a href="#batches">View receiving records <span className="landing-arrow" aria-hidden="true" /></a>
          </article>
          <div className="operations-flow-track" aria-hidden="true"><i /><i /><i /></div>
          <div className="operations-activity">
            <div className="operations-activity-title"><span>RECENT SHOP ACTIVITY</span><b>Stock history</b></div>
            <div className="operations-activity-row"><span className="activity-letter">IN</span><span><b>Stock received</b><small>Daily nutrition · 8 bags</small></span><time>Incoming</time></div>
            <div className="operations-activity-row"><span className="activity-letter out">OUT</span><span><b>Stock updated</b><small>Canine care · quantity adjusted</small></span><time>Updated</time></div>
            <div className="operations-activity-foot"><span />Movement records help keep the timeline clear.</div>
          </div>
        </div>
        <p className="operations-preview-note">Sample supplier and stock entries for illustration; no live shop records shown.</p>
      </div>
    </section>
  );
}
