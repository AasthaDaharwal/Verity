
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle } from "lucide-react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Verity?",
    answer:
      "Verity is an AI-powered document verification and fraud detection platform that helps organizations examine documents, identify inconsistencies and make more informed verification decisions.",
  },
  {
    question: "What types of documents can Verity analyze?",
    answer:
      "Verity is designed to support documents such as academic certificates, marksheets, transcripts, resumes, experience letters, invoices and other business records.",
  },
  {
    question: "How does AI-powered document verification work?",
    answer:
      "Verity combines document classification, text extraction and analysis techniques to identify relevant information, compare document details and highlight potential inconsistencies for review.",
  },
  {
    question: "Can Verity detect manipulated documents?",
    answer:
      "Verity can examine document characteristics and identify potential indicators of image manipulation, inconsistencies and suspicious patterns. These findings are intended to support further investigation.",
  },
  {
    question: "Does AI automatically decide whether a document is fraudulent?",
    answer:
      "No. Verity provides AI-assisted findings and risk indicators, but these do not independently establish fraud. Final verification decisions remain with authorized human reviewers.",
  },
  {
    question: "How is sensitive document data protected?",
    answer:
      "Verity is being designed with security-focused practices, including controlled access, organization-level data separation and secure document handling. Production security measures will be implemented and validated before deployment.",
  },
  {
    question: "Can multiple team members review documents?",
    answer:
      "Verity is designed to support organization-based teams and role-based workflows, helping authorized members collaborate on document verification and review.",
  },
  {
    question: "Is Verity suitable for different industries?",
    answer:
      "Yes. Verity is being developed for use cases across education, recruitment, human resources and business operations, with support for different document verification workflows.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        <motion.div
          className="faq-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="faq-eyebrow">
            <MessageCircle size={17} />
            HAVE QUESTIONS?
          </span>

          <h2>
            Everything you need
            <span> to know about Verity.</span>
          </h2>

          <p>
            Find answers to common questions about document verification,
            AI-powered analysis and how Verity helps organizations build trust.
          </p>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span className="faq-toggle">
                    {isOpen ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="faq-answer">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="faq-bottom-note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>Still have questions?</span>
          <a href="http://localhost:5173/contact">
            Get in touch <span>↗</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;