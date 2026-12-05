import "./BatchStory.css";

const steps = [
  { number: "01", title: "Receive", detail: "Add the product and supplier." },
  { number: "02", title: "Record", detail: "Keep batch and expiry details together." },
  { number: "03", title: "Review", detail: "Follow stock as it moves through the shop." }
];

export default function BatchStory() {
  return (
    <section className="batch-story" id="batches" aria-labelledby="batches-label batches-title">
      <div className="batch-story-photo">
        <img src="/assets/images/livestock-care.jpg" alt="A woman tending to a young calf in a barn" loading="lazy" />
        <span className="batch-photo-caption">ANIMAL HEALTH, FROM THE GROUND UP</span>
      </div>
      <div className="batch-story-content">
        <p className="landing-section-kicker" id="batches-label"><span>04</span> RECEIVING &amp; BATCH HISTORY</p>
        <h2 id="batches-title">Good records travel<br />with every <em>delivery.</em></h2>
        <p className="batch-story-lede">Keep the details from receiving stock connected to the products they belong to.</p>
        <div className="batch-steps">
          {steps.map(item => (
            <article className="batch-step" key={item.number}>
              <span>{item.number}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><i className="landing-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
        <details className="batch-detail-reveal">
          <summary>What can a batch record include? <span aria-hidden="true">+</span></summary>
          <p>Product, supplier, batch number, received quantity, and expiry date, kept together for later review.</p>
        </details>
      </div>
    </section>
  );
}
