import "./PlatformOverview.css";

const capabilities = [
  { number: "01", title: "Know what you carry", copy: "Keep medicines, feed, supplements, and shop essentials organized." },
  { number: "02", title: "See what is moving", copy: "Compare available quantities with the minimum levels you set." },
  { number: "03", title: "Keep the details", copy: "Connect suppliers, received batches, and expiry information." }
];

export default function PlatformOverview() {
  return (
    <section className="platform-overview" id="platform" aria-labelledby="platform-label platform-title">
      <div className="platform-topline">
        <p className="landing-section-kicker" id="platform-label"><span>01</span> A SHOP, BETTER CONNECTED</p>
        <p className="platform-side-note">One thoughtfully organized workspace<br />for the rhythm of a veterinary shop.</p>
      </div>
      <div className="platform-heading">
        <h2 id="platform-title">Everything that keeps<br />animal care <em>moving.</em></h2>
        <p>From the first product entry to the next stock check, VetCare helps make the daily details easier to find and easier to follow.</p>
      </div>
      <div className="platform-capabilities">
        {capabilities.map(item => (
          <article className="platform-capability" key={item.number}>
            <span className="platform-capability-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <span className="platform-capability-rule" />
          </article>
        ))}
      </div>
      <div className="platform-signature"><span className="care-path-dot" />Less hunting through records. More time for what comes next.</div>
    </section>
  );
}
