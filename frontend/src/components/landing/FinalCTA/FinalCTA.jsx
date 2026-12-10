import { Link } from "react-router-dom";
import "./FinalCTA.css";

const questions = [
  {
    question: "What can I manage in VetCare?",
    answer: "The workspace includes product records, suppliers, inventory levels, received stock batches, and dashboard and report views."
  },
  {
    question: "Does the page preview show live shop data?",
    answer: "No. The product previews use illustrative sample details. Your management pages continue to use the application's existing data and backend connections."
  },
  {
    question: "How do I open my workspace?",
    answer: "Choose Create Shop to register a new business workspace, or Login if your shop already has an account."
  }
];

export default function FinalCTA() {
  return (
    <section className="final-cta-section" id="faq" aria-labelledby="faq-label faq-title">
      <div className="final-cta-inner">
        <div className="final-cta-intro">
          <p className="landing-section-kicker" id="faq-label"><span>07</span> BEFORE YOU GET STARTED</p>
          <h2 id="faq-title">A few useful<br /><em>details.</em></h2>
          <p>Know what VetCare covers and what to expect when you open your workspace.</p>
          <Link className="final-cta-button" to="/register">Create your shop <span className="landing-arrow" aria-hidden="true" /></Link>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span>{item.question}<i aria-hidden="true">+</i></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="final-cta-bottomline"><span className="care-path-dot" />A steadier way to keep the shop in view.</div>
    </section>
  );
}
