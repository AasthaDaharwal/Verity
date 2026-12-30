
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="verity-footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">
                <ShieldCheck size={25} />
              </span>

              <span className="footer-logo-text">
                VERITY
                <small>Trust through intelligence.</small>
              </span>
            </Link>

            <p>
              Bringing clarity and confidence to document verification
              through intelligent analysis and human-led decisions.
            </p>

            <div className="footer-socials">
  <a href="mailto:hello@verity.com" aria-label="Email">
    <Mail size={19} />
  </a>
</div>
</div>

          {/* Platform Links */}
          <div className="footer-column">
            <h3>Platform</h3>
            <a href="#platform">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#solutions">Solutions</a>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Get Started</Link>
          </div>

          {/* Solutions */}
          <div className="footer-column">
            <h3>Solutions</h3>
            <a href="#solutions">Education</a>
            <a href="#solutions">HR & Recruitment</a>
            <a href="#solutions">Business</a>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h3>Company</h3>
            <a href="mailto:hello@verity.com">Contact Us</a>
            <a href="#faq">FAQs</a>
            <a href="#top">Back to Top</a>
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Verity. All rights reserved.</p>

          <p className="footer-bottom-note">
            AI-assisted analysis. Human-led verification.
            <span> Built for better decisions.</span>
          </p>

          <a href="#top" className="footer-back-top">
            Back to top <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
