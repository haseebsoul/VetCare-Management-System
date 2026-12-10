import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerShop } from "../services/api";
import "./Login.css";
import "./Register.css";

function VetCareMark() {
  return <span className="auth-brand-mark" aria-hidden="true"><span /></span>;
}

export default function Register() {
  const [form, setForm] = useState({
    shopName: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Create your VetCare shop";
    return () => { document.title = previousTitle; };
  }, []);

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const data = await registerShop({
        shopName: form.shopName.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password
      });

      localStorage.setItem("vetcareToken", data.token);
      localStorage.setItem("vetcareUser", JSON.stringify(data.user));
      localStorage.setItem("vetcareOrganization", JSON.stringify(data.organization));
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "We could not create your shop. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-login-page auth-register-page">
      <section className="auth-story" aria-label="VetCare overview">
        <img className="auth-story-photo" src="/assets/images/hero-vetcare.jpg" alt="A veterinarian calmly examining a dog in a clinic" />
        <div className="auth-story-shade" />
        <Link className="auth-brand" to="/welcome" aria-label="VetCare home">
          <VetCareMark />
          <span>VetCare<span className="auth-brand-period">.</span></span>
        </Link>

        <div className="auth-story-copy">
          <p className="auth-eyebrow"><span />A WORKSPACE FOR YOUR BUSINESS</p>
          <h2>Your shop.<br />Your records.<br /><em>Your care.</em></h2>
          <p>Create a private workspace for your veterinary shop. Your products, suppliers, batches and sales stay separate from every other business.</p>
        </div>

        <div className="auth-story-footer">
          <span>PRIVATE WORKSPACE</span><i /><span>SHOP OWNER</span>
          <small>One clear place to begin.</small>
        </div>
      </section>

      <section className="auth-panel" aria-labelledby="register-title">
        <Link className="auth-mobile-brand" to="/welcome" aria-label="VetCare home">
          <VetCareMark />
          <span>VetCare<span className="auth-brand-period">.</span></span>
        </Link>

        <div className="auth-card auth-register-card">
          <div className="auth-card-heading">
            <p className="auth-form-kicker">START YOUR WORKSPACE</p>
            <h1 id="register-title">Create your shop<span>.</span></h1>
            <p>Your account will be the owner account for this business.</p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            <label className="auth-field" htmlFor="register-shop">
              <span>Veterinary shop / business name</span>
              <input id="register-shop" name="shopName" type="text" autoComplete="organization" placeholder="e.g. Green Valley Vet Store" value={form.shopName} onChange={event => update("shopName", event.target.value)} minLength={2} maxLength={120} required />
            </label>

            <label className="auth-field" htmlFor="register-name">
              <span>Your full name</span>
              <input id="register-name" name="name" type="text" autoComplete="name" placeholder="Enter your name" value={form.name} onChange={event => update("name", event.target.value)} minLength={2} maxLength={100} required />
            </label>

            <label className="auth-field" htmlFor="register-email">
              <span>Business email address</span>
              <input id="register-email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck="false" placeholder="you@yourbusiness.com" value={form.email} onChange={event => update("email", event.target.value)} maxLength={254} required />
            </label>

            <div className="auth-register-password-grid">
              <label className="auth-field" htmlFor="register-password">
                <span>Password</span>
                <input id="register-password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={event => update("password", event.target.value)} minLength={8} required />
              </label>
              <label className="auth-field" htmlFor="register-confirm">
                <span>Confirm password</span>
                <input id="register-confirm" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Enter it again" value={form.confirmPassword} onChange={event => update("confirmPassword", event.target.value)} minLength={8} required />
              </label>
            </div>

            <p className="auth-register-note">Your business gets its own private records. You can create manager and staff accounts after signing in.</p>
            {error && <p className="auth-error" role="alert">{error}</p>}

            <button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? "Creating your shop…" : "Create my VetCare shop"}</span>
              <span className="auth-submit-arrow" aria-hidden="true" />
            </button>
          </form>

          <div className="auth-card-footer">
            <Link to="/welcome"><span aria-hidden="true">←</span> Back to VetCare</Link>
            <span>Already registered? <Link to="/login">Sign in</Link></span>
          </div>
        </div>

        <p className="auth-panel-legal">By creating a workspace, you confirm that you are authorized to manage this business.</p>
      </section>
    </main>
  );
}
