import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { logIn } from "../utils/auth";
import { useAuth } from "../context/useAuth";

function LoginPage() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.returnTo ?? "/";

  const [fields, setFields] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={returnTo} replace />;

  function handleChange(event) {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  }

  function validate() {
    const errs = {};
    if (!fields.identifier.trim()) errs.identifier = "Enter your email or username.";
    if (!fields.password) errs.password = "Enter your password.";
    return errs;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    const result = logIn({ identifier: fields.identifier, password: fields.password });
    setLoading(false);

    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    setUser(result.user);
    navigate(returnTo, { replace: true });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span className="auth-brand-name">smartcart<span className="brand-period">.</span></span>
        </div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Log in to continue shopping.</p>

        {serverError && <div className="auth-server-error" role="alert">{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="auth-identifier">Email or username</label>
            <input
              id="auth-identifier"
              name="identifier"
              autoComplete="username"
              placeholder="you@example.com or username"
              value={fields.identifier}
              onChange={handleChange}
              aria-invalid={Boolean(errors.identifier)}
              aria-describedby={errors.identifier ? "err-identifier" : undefined}
            />
            {errors.identifier && <span className="auth-field-error" id="err-identifier" role="alert">{errors.identifier}</span>}
          </div>
          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={fields.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "err-password" : undefined}
            />
            {errors.password && <span className="auth-field-error" id="err-password" role="alert">{errors.password}</span>}
          </div>
          <button className="button button-primary full-button auth-submit" type="submit" disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          Don&rsquo;t have an account?{" "}
          <Link to="/signup" state={{ returnTo }} className="auth-switch-link">Sign up</Link>
        </p>
        <p className="auth-demo-note">
          <strong>Demo prototype.</strong> No real data is collected. Credentials are stored locally in your browser only.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
