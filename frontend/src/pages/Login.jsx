import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Send login details to the backend
  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await loginUser({ email, password });

      // Save JWT token and admin information
      localStorage.setItem("vetcareToken", data.token);
      localStorage.setItem("vetcareUser", JSON.stringify(data.user));

      // Open dashboard after successful login
      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          <span className="brand-mark">+</span>
          <div>
            <strong>VetCare</strong>
            <small>SHOP MANAGEMENT</small>
          </div>
        </div>

        <span className="eyebrow">ADMIN PORTAL</span>

        <h1>Welcome back</h1>

        <p className="muted">
          Sign in to manage your veterinary shop.
        </p>

        <form onSubmit={submit} className="login-form">

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your admin email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </label>

          {error && (
            <p className="error-text">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="button button-primary button-wide"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

        </form>

        <p className="login-note">
          Secure administrator login.
        </p>

      </div>
    </div>
  );
}