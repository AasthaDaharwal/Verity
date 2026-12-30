
import React from "react";
import { motion } from "framer-motion";
import {
  CloudUpload,
  ScanText,
  ShieldAlert,
  UserCheck,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: CloudUpload,
    title: "Upload Documents",
    description:
      "Submit resumes, certificates, marksheets or business documents through a secure verification workspace.",
    detail: "SECURE DOCUMENT SUBMISSION",
  },
  {
    number: "02",
    icon: ScanText,
    title: "Extract Information",
    description:
      "OCR and intelligent processing identify document types and extract relevant information into structured data.",
    detail: "OCR & DATA EXTRACTION",
  },
  {
    number: "03",
    icon: ShieldAlert,
    title: "Analyze & Detect",
    description:
      "Analyze document details, compare information and highlight suspicious patterns or inconsistencies.",
    detail: "AI-ASSISTED ANALYSIS",
  },
  {
    number: "04",
    icon: UserCheck,
    title: "Human Verification",
    description:
      "Review findings, examine supporting information and make informed final verification decisions.",
    detail: "HUMAN-LED DECISIONS",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const stepVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-container">

        {/* Heading */}
        <motion.div
          className="how-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="how-eyebrow">
            THE VERITY WORKFLOW
          </span>

          <h2>
            From upload to
            <span> verified decisions.</span>
          </h2>

          <p>
            A streamlined verification journey that combines
            intelligent document processing, AI-assisted analysis
            and human expertise.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="how-steps"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.number}>
                <motion.div
                  className="how-step"
                  variants={stepVariants}
                  whileHover={{ y: -9 }}
                >
                  <div className="how-step-top">
                    <span className="how-step-number">
                      STEP {step.number}
                    </span>

                    <span className="how-step-check">
                      <CheckCircle2 size={17} />
                    </span>
                  </div>

                  <div className="how-step-icon">
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <div className="how-step-content">
                    <span className="how-step-detail">
                      {step.detail}
                    </span>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>
                  </div>

                  <div className="how-step-footer">
                    <span>0{index + 1}</span>
                    <ArrowDown size={18} />
                  </div>
                </motion.div>

                {index !== steps.length - 1 && (
                  <motion.div
                    className="how-connector"
                    variants={stepVariants}
                  >
                    <div className="how-connector-line"></div>
                    <div className="how-connector-arrow">→</div>
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          className="how-bottom-note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="how-bottom-icon">
            <ShieldAlert size={21} />
          </div>

          <p>
            <strong>Human judgment stays at the center.</strong>
            AI assists the verification process, while authorized
            reviewers remain responsible for final decisions.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default HowItWorks;
