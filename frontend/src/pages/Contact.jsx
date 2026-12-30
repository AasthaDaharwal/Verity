
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowLeft,
  Mail,
  MessageSquare,
  Send,
  ArrowUpRight,
} from "lucide-react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject || "Verity Contact Request");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:contact@verity.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-page">
      <header className="contact-navbar">
        <Link to="/" className="contact-brand">
          <span className="contact-brand-icon">
            <ShieldCheck size={23} />
          </span>
          <span>verity<span className="brand-dot">.</span></span>
        </Link>

        <Link to="/" className="contact-back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </header>

      <main className="contact-main">
        <motion.section
          className="contact-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-eyebrow">
            <MessageSquare size={15} /> GET IN TOUCH
          </span>

          <h1>
            Let's build a more
            <span> trustworthy future.</span>
          </h1>

          <p>
            Have questions about document verification, fraud detection,
            or the Verity platform? We'd love to hear from you.
          </p>

          <div className="contact-info">
            <div className="contact-info-icon">
              <Mail size={20} />
            </div>
            <div>
              <small>CONTACT</small>
              <p>Send us your questions using the form.</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="contact-form-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="contact-form-heading">
            <h2>Send us a message</h2>
            <p>Fill in the details below and we'll be in touch.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="contact-field-row">
              <div className="contact-field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <Send size={17} />
            </button>

            <p className="contact-form-note">
              Your email application will open with your message prepared.
            </p>
          </form>
        </motion.section>
      </main>

      <footer className="contact-footer">
        <span>© {new Date().getFullYear()} Verity. Technology with trust.</span>
        <Link to="/">Explore Verity <ArrowUpRight size={14} /></Link>
      </footer>
    </div>
  );
};

export default Contact;