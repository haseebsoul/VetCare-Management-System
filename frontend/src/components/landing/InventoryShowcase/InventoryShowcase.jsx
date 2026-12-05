import "./InventoryShowcase.css";

const inventoryRows = [
  { label: "Canine care", category: "Medicine", onHand: "24 units", minimum: "8", level: "In range", tone: "steady", width: "74%" },
  { label: "Daily nutrition", category: "Animal feed", onHand: "4 bags", minimum: "8", level: "Review stock", tone: "low", width: "28%" },
  { label: "Joint support", category: "Supplement", onHand: "18 bottles", minimum: "6", level: "In range", tone: "steady", width: "68%" }
];

export default function InventoryShowcase() {
  return (
    <section className="inventory-showcase" id="inventory" aria-labelledby="inventory-label inventory-title">
      <div className="inventory-intro">
        <p className="landing-section-kicker" id="inventory-label"><span>03</span> INVENTORY, AT A GLANCE</p>
        <h2 id="inventory-title">Know what is on the shelf.<br /><em>And what needs a look.</em></h2>
        <p>Available stock beside the minimum you set. A simple view that makes the next check easier to spot.</p>
        <div className="inventory-pullquote"><span className="care-path-dot" />A clearer signal for the small things that keep a shop running.</div>
      </div>

      <div className="inventory-workspace" aria-label="Illustrative inventory preview with sample quantities">
        <div className="inventory-workspace-head">
          <div><span>YOUR STOCKROOM</span><h3>Inventory overview</h3></div>
          <span className="inventory-sample-badge">Illustrative sample</span>
        </div>
        <div className="inventory-summary">
          <div><span>CATALOGUE</span><b>All products</b></div>
          <div><span>NEEDS A LOOK</span><b><i />Review level</b></div>
          <div><span>STOCK VIEW</span><b>By category</b></div>
        </div>
        <div className="inventory-table">
          <div className="inventory-table-head"><span>PRODUCT</span><span>ON HAND / MINIMUM</span><span>STOCK LEVEL</span><span>STATUS</span></div>
          {inventoryRows.map(row => (
            <div className="inventory-row" key={row.label}>
              <span className="inventory-name"><b>{row.label}</b><small>{row.category}</small></span>
              <span className="inventory-quantity"><b>{row.onHand}</b><small>Minimum {row.minimum}</small></span>
              <span className={"inventory-level " + row.tone}><i style={{ width: row.width }} /></span>
              <span className={"inventory-status " + row.tone}><i />{row.level}</span>
            </div>
          ))}
        </div>
        <p className="inventory-caption">Sample names and quantities shown for illustration only.</p>
      </div>
    </section>
  );
}
