import "./ProductShowcase.css";

const productKinds = [
  { name: "Veterinary medicines", type: "MEDICINE", detail: "Treatments and daily essentials", swatch: "medicine" },
  { name: "Animal feed", type: "NUTRITION", detail: "Feed and nutritional support", swatch: "feed" },
  { name: "Supplements", type: "WELLNESS", detail: "Everyday health products", swatch: "supplement" }
];

export default function ProductShowcase() {
  return (
    <section className="product-showcase" id="products" aria-labelledby="products-label products-title">
      <div className="product-image-panel">
        <img src="/assets/images/veterinary-medicines.jpg" alt="Veterinary medicines and vaccine bottles arranged on a shelf" loading="lazy" />
        <span className="product-image-index">THE EVERYDAY ESSENTIALS <b>02 / 08</b></span>
        <div className="product-image-callout"><span className="product-callout-mark">V</span><span><b>A catalogue with context</b><small>Keep product details close to the shelf.</small></span></div>
      </div>
      <div className="product-showcase-copy">
        <p className="landing-section-kicker" id="products-label"><span>02</span> THE PRODUCT CATALOGUE</p>
        <h2 id="products-title">A good place for every kind of <em>care.</em></h2>
        <p>Give the products behind your work a clear home. Keep categories, prices, and the details you look up most together.</p>
        <div className="product-kind-list">
          {productKinds.map((item, index) => (
            <article className="product-kind-row" key={item.name}>
              <span className={"product-kind-swatch " + item.swatch}>{String(index + 1).padStart(2, "0")}</span>
              <span className="product-kind-copy"><b>{item.name}</b><small>{item.detail}</small></span>
              <span className="product-kind-type">{item.type}</span>
            </article>
          ))}
        </div>
        <p className="product-image-credit">Photography is illustrative. VetCare does not endorse the pictured products.</p>
      </div>
    </section>
  );
}
