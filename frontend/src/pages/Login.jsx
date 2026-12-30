
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { loginUser } from "../api";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });

      if (!response.token || !response.user) {
        throw new Error("Invalid response from server.");
      }

      // Store authentication details
      localStorage.setItem("verity-token", response.token);
      localStorage.setItem("verity-user", JSON.stringify(response.user));
      localStorage.setItem(
        "verity-organization",
        JSON.stringify(response.organization)
      );

      navigate("/workspace", { replace: true });

    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <Link to="/" className="login-brand">
          <span className="login-brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>verity<span className="brand-dot">.</span></span>
        </Link>

        <motion.div
          className="login-intro"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="login-eyebrow">
            INTELLIGENT DOCUMENT VERIFICATION
          </span>

          <h1>
            Welcome back.
            <br />
            <span>Trust what</span>
            <br />
            you verify.
          </h1>

          <p>
            Your document verification workspace is just
            one step away. Sign in to manage documents,
            review findings and make informed decisions.
          </p>

          <div className="login-trust-note">
            <ShieldCheck size={19} />
            <span>Secure access. Smarter verification. Human-led decisions.</span>
          </div>
        </motion.div>

        <div className="login-left-footer">
          © {new Date().getFullYear()} Verity. All rights reserved.
        </div>
      </div>

      <div className="login-right">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="login-mobile-brand">
            <ShieldCheck size={25} />
            <span>verity<span className="brand-dot">.</span></span>
          </div>

          <div className="login-heading">
            <span className="login-small-label">YOUR WORKSPACE</span>
            <h2>Sign in to Verity</h2>
            <p>Enter your account details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
              />
            </div>

            <div className="login-field">
              <div className="login-password-label">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              <div className="login-password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowUpRight size={18} />}
            </button>
          </form>

          <div className="login-divider">
            <span>NEW TO VERITY?</span>
          </div>

          <p className="login-register">
            Don't have an account?
            <Link to="/register"> Create an account</Link>
          </p>

          <p className="login-security">
            <ShieldCheck size={15} />
            Your workspace is protected with secure authentication.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;