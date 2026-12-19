import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { signUp, emptyAddress } from "../utils/auth";
import { useAuth } from "../context/useAuth";
import AddressFields from "../components/common/AddressFields";

const PASSWORD_MIN = 8;

function SignupPage() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.returnTo ?? "/";

  const [fields, setFields] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [address, setAddress] = useState(emptyAddress());
  const [showAddress, setShowAddress] = useState(false);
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
    if (!fields.username.trim() || fields.username.trim().length < 3) {
      errs.username = "Username must be at least 3 characters.";
    } else if (!/^[a-zA-Z0-9_]+$/.test(fields.username.trim())) {
      errs.username = "Only letters, numbers, and underscores allowed.";
    }
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      errs.email = "Enter a valid email address.";
    }
    if (fields.password.length < PASSWORD_MIN) {
      errs.password = `Password must be at least ${PASSWORD_MIN} characters.`;
    } else if (!/[A-Z]/.test(fields.password)) {
      errs.password = "Password must contain at least one uppercase letter.";
    } else if (!/[0-9]/.test(fields.password)) {
      errs.password = "Password must contain at least one number.";
    }
    if (fields.password !== fields.confirmPassword) {
      errs.confirmPassword = "Passwords do not match.";
    }
    return errs;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    const result = signUp({
      username: fields.username.trim(),
      email: fields.email.trim(),
      password: fields.password,
      address: showAddress ? address : emptyAddress(),
    });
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
      <div className="auth-card auth-card-wide">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span className="auth-brand-name">smartcart<span className="brand-period">.</span></span>
        </div>
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Free forever. No spam, ever.</p>

        {serverError && <div className="auth-server-error" role="alert">{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-form-row">
            <div className="auth-field">
              <label htmlFor="au-username">Username</label>
              <input
                id="au-username"
                name="username"
                autoComplete="username"
                placeholder="e.g. sandeep_79"
                value={fields.username}
                onChange={handleChange}
                aria-invalid={Boolean(errors.username)}
                aria-describedby={errors.username ? "err-username" : undefined}
              />
              {errors.username && <span className="auth-field-error" id="err-username" role="alert">{errors.username}</span>}
            </div>
            <div className="auth-field">
              <label htmlFor="au-email">Email</label>
              <input
                id="au-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={fields.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && <span className="auth-field-error" id="err-email" role="alert">{errors.email}</span>}
            </div>
          </div>
          <div className="auth-form-row">
            <div className="auth-field">
              <label htmlFor="au-password">Password</label>
              <input
                id="au-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                value={fields.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "err-pwd" : undefined}
              />
              {errors.password && <span className="auth-field-error" id="err-pwd" role="alert">{errors.password}</span>}
            </div>
            <div className="auth-field">
              <label htmlFor="au-confirm">Confirm password</label>
              <input
                id="au-confirm"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat your password"
                value={fields.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? "err-confirm" : undefined}
              />
              {errors.confirmPassword && <span className="auth-field-error" id="err-confirm" role="alert">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Optional address at registration */}
          <div className="auth-address-toggle">
            <button
              type="button"
              className="text-button"
              onClick={() => setShowAddress((v) => !v)}
              aria-expanded={showAddress}
            >
              {showAddress ? "▾ Hide delivery address (optional)" : "▸ Add delivery address (optional)"}
            </button>
          </div>

          {showAddress && (
            <div className="auth-address-section">
              <AddressFields values={address} onChange={setAddress} errors={{}} />
            </div>
          )}

          <button className="button button-primary full-button auth-submit" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login" state={{ returnTo }} className="auth-switch-link">Log in</Link>
        </p>
        <p className="auth-demo-note">
          <strong>Demo prototype.</strong> Credentials are stored only in your browser. This is not a production authentication system.
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
