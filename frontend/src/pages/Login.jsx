import { ArrowLeft, ArrowRight, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async (event) => {
  event.preventDefault();

  setError("");
  setLoading(true);

  try {
    const response = await fetch("http://127.0.0.1:8000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Login failed");
    }

    localStorage.setItem("access_token", data.access_token);

    navigate("/dashboard");
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <main className="auth-page">
      <div className="auth-brand">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Sparkles size={18} />
          </span>
          Lumora<span>AI</span>
        </Link>
      </div>

      <div className="auth-card">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back home
        </Link>

        <div className="auth-heading">
          <div className="auth-icon">
            <Sparkles size={22} />
          </div>

          <span className="section-label">WELCOME BACK</span>

          <h1>Continue learning.</h1>

          <p>
            Sign in to continue your personalized LumoraAI journey.
          </p>
        </div>

        <form className="login-form"  onSubmit={handleLogin}>
          <label>
            Email
            <div className="input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </label>

          <label>
            Password
            <div className="input-wrapper">
              <LockKeyhole size={18} />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </label>
          {error && (
            <p className="login-error">
              {error}
            </p>
          )}
          <button
           type="submit"
            className="primary-button full-width"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="auth-footer">
          New to LumoraAI?{" "}
          <Link to="/login">Create an account</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;