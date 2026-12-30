
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import "./FinalCTA.css";

const FinalCTA = () => {
  return (
    <section className="final-cta-section">
      <div className="final-cta-glow"></div>

      <motion.div
        className="final-cta-container"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="final-cta-icon"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ShieldCheck size={30} />
        </motion.div>

        <span className="final-cta-eyebrow">
          YOUR DOCUMENTS. YOUR TRUST.
        </span>

        <h2>
          Make every
          <span> verification count.</span>
        </h2>

        <p>
          Bring clarity, consistency and confidence to your document
          verification process with Verity.
        </p>

        <div className="final-cta-actions">
          <a href="/register" className="final-cta-primary">
            Get Started
            <ArrowUpRight size={19} />
          </a>

          <a href="http://localhost:5173/contact" className="final-cta-secondary">
            Contact Us
          </a>
        </div>

        <div className="final-cta-trust">
          <span className="final-cta-dot"></span>
          AI-assisted analysis. Human-led verification.
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
