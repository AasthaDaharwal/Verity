import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { registerUser } from "../api";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organizationName: "",
    industry: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        organizationName: formData.organizationName.trim(),
        industry: formData.industry,
        password: formData.password,
      });

      // Save authentication details
      localStorage.setItem("verity-token", response.token);
      localStorage.setItem("verity-user", JSON.stringify(response.user));
      localStorage.setItem(
        "verity-organization",
        JSON.stringify(response.organization)
      );

      // Redirect to workspace
      navigate("/workspace", { replace: true });

    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <Link to="/" className="register-brand">
          <span className="register-brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>verity<span className="register-brand-dot">.</span></span>
        </Link>

        <motion.div
          className="register-intro"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="register-eyebrow">
            GET STARTED WITH VERITY
          </span>

          <h1>
            Build trust.
            <br />
            <span>One document</span>
            <br />
            at a time.
          </h1>

          <p>
            Create your organization workspace and bring
            smarter document verification into your workflow.
            Identify inconsistencies and make informed decisions
            with AI-assisted analysis.
          </p>

          <div className="register-trust-note">
            <ShieldCheck size={19} />
            <span>AI-assisted analysis. Human-led verification.</span>
          </div>
        </motion.div>

        <div className="register-left-footer">
          © {new Date().getFullYear()} Verity. All rights reserved.
        </div>
      </div>

      <div className="register-right">
        <motion.div
          className="register-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="register-mobile-brand">
            <ShieldCheck size={25} />
            <span>verity<span className="register-brand-dot">.</span></span>
          </div>

          <div className="register-heading">
            <span className="register-small-label">CREATE YOUR WORKSPACE</span>
            <h2>Create your account</h2>
            <p>Set up your organization to get started with Verity.</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
            <div className="register-field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="email">Work email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="organizationName">Organization name</label>
              <input
                id="organizationName"
                name="organizationName"
                type="text"
                placeholder="Enter your organization name"
                value={formData.organizationName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="industry">Industry</label>
              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                required
              >
                <option value="">Select your industry</option>
                <option value="education">Education</option>
                <option value="hr">Human Resources</option>
                <option value="recruitment">Recruitment</option>
                <option value="business">Business / Enterprise</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="register-field">
              <label htmlFor="password">Password</label>
              <div className="register-password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <span className="register-hint">
                Use at least 8 characters.
              </span>
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="register-password-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter your password again"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <div className="register-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <ArrowUpRight size={18} />}
            </button>
          </form>

          <p className="register-login">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <p className="register-security">
            <ShieldCheck size={15} />
            Your organization workspace is protected with secure authentication.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
