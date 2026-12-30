
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  FileText,
  ScanSearch,
  Fingerprint,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import "./Hero.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background-glow" />
      <div className="hero-grid-pattern" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="hero-eyebrow">
            <Sparkles size={15} />
            INTELLIGENT DOCUMENT VERIFICATION
          </motion.div>

          <motion.h1 variants={fadeUp}>
            Trust Every
            <br />
            <span>Document.</span>
            <br />
            Verify with Confidence.
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-description">
            Verity brings AI-powered document analysis and fraud detection
            together in one platform. Identify inconsistencies, uncover
            suspicious indicators, and help your team make informed decisions.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <a href="/register" className="hero-primary-btn">
              Get Started <ArrowUpRight size={18} />
            </a>

            <a href="#features" className="hero-secondary-btn">
              Explore Features
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="hero-trust-note">
            <ShieldCheck size={17} />
            <span>AI-assisted analysis. Human-led verification.</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, x: 35 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="hero-visual-glow" />

          <motion.div
            className="hero-document-card"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="hero-document-top">
              <div className="hero-document-icon">
                <FileText size={21} />
              </div>
              <div>
                <span>DOCUMENT PREVIEW</span>
                <strong>Academic Certificate</strong>
              </div>
              <span className="hero-file-type">PDF</span>
            </div>

            <div className="hero-certificate">
              <div className="certificate-seal">
                <ShieldCheck size={25} />
              </div>
              <span className="certificate-overline">DOCUMENT SAMPLE</span>
              <h3>Certificate of Achievement</h3>
              <div className="certificate-divider" />
              <p>This document represents a sample certificate used to demonstrate Verity's analysis workflow.</p>

              <div className="certificate-lines">
                <span />
                <span />
                <span />
              </div>

              <div className="certificate-footer">
                <span>DOCUMENT ANALYSIS PREVIEW</span>
                <Fingerprint size={24} />
              </div>
            </div>

            <div className="hero-scanning-line" />
          </motion.div>

          <motion.div
            className="hero-analysis-card"
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="analysis-card-heading">
              <div className="analysis-icon">
                <ScanSearch size={19} />
              </div>
              <div>
                <strong>AI Document Analysis</strong>
                <span>Illustrative workflow</span>
              </div>
            </div>

            <div className="analysis-item">
              <CheckCircle2 size={16} />
              <span>Text extraction</span>
              <small>Preview</small>
            </div>

            <div className="analysis-item">
              <ScanSearch size={16} />
              <span>Consistency checks</span>
              <small>Preview</small>
            </div>

            <div className="analysis-item">
              <ShieldCheck size={16} />
              <span>Fraud indicators</span>
              <small>Review</small>
            </div>
          </motion.div>

          <div className="hero-visual-caption">
            <span className="caption-dot" />
            SAMPLE INTERFACE — NOT A LIVE VERIFICATION RESULT
          </div>
        </motion.div>
      </div>

      <div className="hero-bottom-gradient" />
    </section>
  );
};

export default Hero;
