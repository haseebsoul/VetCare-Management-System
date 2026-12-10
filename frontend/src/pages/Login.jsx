import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import "./Login.css";

function VetCareMark() {
  return (
    <span className="auth-brand-mark" aria-hidden="true">
      <span />
    </span>
  );
}

function EyeIcon({ hidden }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {hidden ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a15 15 0 0 1-3.1 3.7" />
          <path d="M6.2 6.2C3.9 7.7 2 12 2 12s3.5 7 10 7a9.4 9.4 0 0 0 3-.5" />
        </>
      ) : (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "VetCare Shop Sign In";
    return () => { document.title = previousTitle; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email address and password to continue.");
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser({ email: email.trim(), password });
      localStorage.setItem("vetcareToken", data.token);
      localStorage.setItem("vetcareUser", JSON.stringify(data.user));
      localStorage.setItem("vetcareOrganization", JSON.stringify(data.organization));
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "We could not sign you in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-login-page">
      <section className="auth-story" aria-label="VetCare overview">
        <img
          className="auth-story-photo"
          src="/assets/images/hero-vetcare.jpg"
          alt="A veterinarian calmly examining a dog in a clinic"
        />
        <div className="auth-story-shade" />
        <Link className="auth-brand" to="/welcome" aria-label="VetCare home">
          <VetCareMark />
          <span>VetCare<span className="auth-brand-period">.</span></span>
        </Link>

        <div className="auth-story-copy">
          <p className="auth-eyebrow"><span />MADE FOR THE PEOPLE BEHIND ANIMAL CARE</p>
          <h2>Good care needs<br />a little more <em>order.</em></h2>
          <p>Bring products, suppliers, and everyday stock into one calmer workspace, so your attention stays with the work that matters.</p>
        </div>

        <div className="auth-story-footer">
          <span>PRODUCTS</span><i /><span>INVENTORY</span><i /><span>SUPPLIERS</span>
          <small>A clearer view of the day.</small>
        </div>
      </section>

      <section className="auth-panel" aria-labelledby="login-title">
        <Link className="auth-mobile-brand" to="/welcome" aria-label="VetCare home">
          <VetCareMark />
          <span>VetCare<span className="auth-brand-period">.</span></span>
        </Link>

        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="auth-form-kicker">VETCARE SHOP ACCESS</p>
            <h1 id="login-title">Welcome back<span>.</span></h1>
            <p>Sign in to open your shop workspace.</p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            <label className="auth-field" htmlFor="login-email">
              <span>Email address</span>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck="false"
                placeholder="you@yourclinic.com"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="auth-field" htmlFor="login-password">
              <span>Password</span>
              <span className="auth-password-wrap">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  required
                />
                <button
                  className="auth-password-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(visible => !visible)}
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </span>
            </label>

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? "Signing in…" : "Sign in to VetCare"}</span>
              <span className="auth-submit-arrow" aria-hidden="true" />
            </button>
          </form>

          <div className="auth-security-note">
            <span className="auth-security-icon" aria-hidden="true">✓</span>
            <p><strong>Your shop workspace is private</strong><br />Sign in with the account created by you or your shop owner.</p>
          </div>

          <div className="auth-card-footer">
            <Link to="/welcome"><span aria-hidden="true">←</span> Back to VetCare</Link>
            <span>New to VetCare? <Link to="/register">Create a shop</Link></span>
          </div>
        </div>

        <p className="auth-panel-legal">Your account and shop records stay protected by VetCare.</p>
      </section>
    </main>
  );
}
