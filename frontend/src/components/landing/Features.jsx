import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FileSearch,
  BrainCircuit,
  ShieldAlert,
  UserCheck,
  ArrowUpRight,
} from "lucide-react";
import "./Features.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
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

const features = [
  {
    number: "01",
    icon: FileSearch,
    title: "Document Intelligence",
    description:
      "Extract and classify information from resumes, certificates, marksheets and business documents with intelligent document processing.",
    tag: "SMART EXTRACTION",
    path: "/workspace/upload",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI-Powered Analysis",
    description:
      "Analyze extracted information, compare document details and identify inconsistencies that may require further investigation.",
    tag: "INTELLIGENT ANALYSIS",
    path: "/workspace/fraud-analysis",
  },
  {
    number: "03",
    icon: ShieldAlert,
    title: "Fraud Indicators",
    description:
      "Highlight suspicious patterns, duplicate documents and potential image manipulation indicators for closer examination.",
    tag: "RISK DETECTION",
    path: "/workspace/fraud-analysis",
  },
  {
    number: "04",
    icon: UserCheck,
    title: "Human Review",
    description:
      "Give verification teams a structured review process where findings can be examined and final decisions remain human-led.",
    tag: "HUMAN CONTROL",
    path: "/workspace/review-queue",
  },
];

function Features() {
  const navigate = useNavigate();
  return (
    <section className="features-section" id="features">
      <div className="features-container">
        <motion.div
          className="features-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="features-eyebrow">WHAT MAKES VERITY DIFFERENT</span>

          <h2>
            Everything you need to
            <span> verify with confidence.</span>
          </h2>

          <p>
            From intelligent document extraction to detailed fraud indicators,
            Verity brings the verification workflow together in one platform.
          </p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.article
                className="feature-card"
                key={feature.number}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                onClick={() => navigate(feature.path)}
                style={{ cursor: "pointer" }}
                role="link"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    navigate(feature.path);
                  }
                }}
              >
                <div className="feature-card-top">
                  <div className="feature-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="feature-number">{feature.number}</span>
                </div>

                <div className="feature-card-content">
                  <span className="feature-tag">{feature.tag}</span>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>
                </div>

                <div className="feature-card-bottom">
                  <span>Explore capability</span>
                  <ArrowUpRight size={20} />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Features;
