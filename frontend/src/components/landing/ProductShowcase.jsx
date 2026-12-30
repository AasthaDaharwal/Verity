
import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  ScanSearch,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
  Fingerprint,
  Eye,
  Sparkles,
} from "lucide-react";
import "./ProductShowcase.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const panelVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function ProductShowcase() {
  return (
    <section className="showcase-section" id="platform">
      <div className="showcase-container">

        {/* Section Heading */}
        <motion.div
          className="showcase-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="showcase-eyebrow">
            <Sparkles size={15} />
            INSIDE THE PLATFORM
          </span>

          <h2>
            One platform.
            <span> Complete clarity.</span>
          </h2>

          <p>
            Experience a smarter verification workflow.
            From document extraction to explainable findings,
            everything stays organized in one place.
          </p>
        </motion.div>

        {/* Product Interface */}
        <motion.div
          className="showcase-window"
          variants={panelVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Window Header */}
          <div className="showcase-window-header">
            <div className="showcase-window-brand">
              <div className="showcase-brand-icon">
                <Fingerprint size={19} />
              </div>
              <span>verity<span className="brand-dot">.</span></span>
            </div>

            <div className="showcase-window-status">
              <span className="status-dot"></span>
              SAMPLE WORKSPACE
            </div>

            <div className="showcase-window-controls">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          {/* Main Workspace */}
          <div className="showcase-workspace">

            {/* Sidebar */}
            <aside className="showcase-sidebar">
              <div className="showcase-sidebar-label">
                WORKSPACE
              </div>

              <div className="showcase-sidebar-item active">
                <ScanSearch size={17} />
                <span>Overview</span>
              </div>

              <div className="showcase-sidebar-item">
                <FileText size={17} />
                <span>Documents</span>
              </div>

              <div className="showcase-sidebar-item">
                <ShieldCheck size={17} />
                <span>Verification</span>
              </div>

              <div className="showcase-sidebar-item">
                <Clock3 size={17} />
                <span>Review queue</span>
              </div>

              <div className="showcase-sidebar-bottom">
                <div className="showcase-sidebar-avatar">V</div>
                <div>
                  <strong>Verification team</strong>
                  <small>Sample account</small>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="showcase-main">

              <div className="showcase-main-heading">
                <div>
                  <span>DOCUMENT INTELLIGENCE</span>
                  <h3>Verification workspace</h3>
                  <p>Review document information and analysis findings.</p>
                </div>

                <div className="showcase-case-badge">
                  CASE #VT-001
                </div>
              </div>

              {/* Document Preview */}
              <div className="showcase-content-grid">

                <div className="showcase-document-panel">
                  <div className="showcase-panel-heading">
                    <div>
                      <FileText size={18} />
                      <strong>Uploaded document</strong>
                    </div>
                    <Eye size={17} />
                  </div>

                  <div className="showcase-document">
                    <div className="sample-doc-top">
                      <div className="sample-doc-logo">
                        <ShieldCheck size={20} />
                      </div>
                      <span>DOCUMENT PREVIEW</span>
                    </div>

                    <div className="sample-doc-title">
                      CERTIFICATE
                    </div>

                    <div className="sample-doc-subtitle">
                      OF COMPLETION
                    </div>

                    <div className="sample-doc-line long"></div>
                    <div className="sample-doc-line medium"></div>

                    <div className="sample-doc-highlight">
                      <div className="sample-doc-line long"></div>
                      <div className="sample-doc-line short"></div>
                    </div>

                    <div className="sample-doc-signature">
                      <div className="signature-line"></div>
                      <span>AUTHORIZED SIGNATURE</span>
                    </div>

                    <div className="sample-doc-footer">
                      SAMPLE DOCUMENT · NOT A REAL CERTIFICATE
                    </div>
                  </div>

                  <div className="showcase-file-info">
                    <div className="showcase-file-icon">
                      <FileText size={19} />
                    </div>
                    <div>
                      <strong>sample-certificate.pdf</strong>
                      <span>PDF document · Illustrative sample</span>
                    </div>
                    <CheckCircle2 size={19} />
                  </div>
                </div>

                {/* Analysis Panel */}
                <div className="showcase-analysis-panel">

                  <div className="showcase-panel-heading">
                    <div>
                      <Sparkles size={18} />
                      <strong>AI analysis</strong>
                    </div>
                    <span className="analysis-demo-tag">DEMO</span>
                  </div>

                  <div className="analysis-summary">
                    <div className="analysis-summary-icon">
                      <ScanSearch size={22} />
                    </div>
                    <div>
                      <strong>Document processed</strong>
                      <span>Illustrative analysis output</span>
                    </div>
                  </div>

                  <div className="analysis-progress-heading">
                    <span>Analysis stages</span>
                    <span>Sample workflow</span>
                  </div>

                  <div className="analysis-stage">
                    <div className="analysis-stage-icon">
                      <CheckCircle2 size={17} />
                    </div>
                    <div>
                      <strong>Text extraction</strong>
                      <span>Information identified</span>
                    </div>
                    <span className="stage-complete">DONE</span>
                  </div>

                  <div className="analysis-stage">
                    <div className="analysis-stage-icon">
                      <CheckCircle2 size={17} />
                    </div>
                    <div>
                      <strong>Document classification</strong>
                      <span>Document type identified</span>
                    </div>
                    <span className="stage-complete">DONE</span>
                  </div>

                  <div className="analysis-stage">
                    <div className="analysis-stage-icon warning">
                      <AlertTriangle size={17} />
                    </div>
                    <div>
                      <strong>Consistency review</strong>
                      <span>Requires human examination</span>
                    </div>
                    <span className="stage-review">REVIEW</span>
                  </div>

                  <div className="showcase-review-note">
                    <AlertTriangle size={18} />
                    <p>
                      Automated findings are indicators, not proof
                      of fraud. Final decisions require human review.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Review Bar */}
              <div className="showcase-bottom-bar">
                <div className="showcase-bottom-info">
                  <div className="showcase-bottom-icon">
                    <UserReviewIcon />
                  </div>
                  <div>
                    <strong>Human verification</strong>
                    <span>Reviewer decision pending</span>
                  </div>
                </div>

                <div className="showcase-review-status">
                  <Clock3 size={16} />
                  Awaiting review
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Bottom Caption */}
        <motion.div
          className="showcase-caption"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="showcase-caption-dot"></span>
          Illustrative product interface — not live verification results.
        </motion.div>

      </div>
    </section>
  );
}

function UserReviewIcon() {
  return <ShieldCheck size={20} />;
}

export default ProductShowcase;
