
import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  Building2,
  ArrowUpRight,
  FileCheck2,
} from "lucide-react";
import "./Solutions.css";

const solutions = [
  {
    id: "education",
    number: "01",
    category: "EDUCATION",
    title: "Building trust in every academic record.",
    description:
      "Help educational institutions review academic documents with greater clarity. Verity supports the examination of marksheets, degree certificates, transcripts and other student records.",
    points: [
      "Academic certificate review",
      "Marksheets and transcript analysis",
      "Document inconsistency indicators",
    ],
    icon: GraduationCap,
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "University campus with students",
    visualLabel: "ACADEMIC DOCUMENTS",
    visualTitle: "Student records",
    visualStatus: "Ready for review",
  },
  {
    id: "hr",
    number: "02",
    category: "HR & RECRUITMENT",
    title: "Make candidate document reviews more reliable.",
    description:
      "Support recruitment teams as they examine resumes, experience letters and candidate credentials. Bring extracted information and potential inconsistencies into one review workflow.",
    points: [
      "Resume and experience letter review",
      "Candidate detail comparison",
      "Human-led verification workflow",
    ],
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Professional team collaborating in an office",
    visualLabel: "CANDIDATE VERIFICATION",
    visualTitle: "Candidate profile",
    visualStatus: "Analysis supported",
  },
  {
    id: "business",
    number: "03",
    category: "BUSINESSES",
    title: "Bring more confidence to business documentation.",
    description:
      "Help teams examine invoices, business records and supporting documents. Identify information that may need closer attention before a reviewer makes a decision.",
    points: [
      "Invoice and business record review",
      "Cross-document comparisons",
      "Organized verification records",
    ],
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Bright modern business office",
    visualLabel: "BUSINESS DOCUMENTS",
    visualTitle: "Document assessment",
    visualStatus: "Review supported",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function SolutionItem({ solution, index }) {
  const Icon = solution.icon;
  const reverse = index % 2 !== 0;

  return (
    <motion.article
      className={`solution-row ${reverse ? "solution-row-reverse" : ""}`}
      variants={reveal}
    >
      <div className="solution-image-wrap">
        <img
          className="solution-image"
          src={solution.image}
          alt={solution.imageAlt}
          loading="lazy"
        />

        <div className="solution-image-shade" />

        <div className="solution-image-number">{solution.number}</div>

        <div className="solution-floating-card">
          <div className="solution-floating-top">
            <span className="solution-floating-icon">
              <FileCheck2 size={19} />
            </span>
            <span>{solution.visualLabel}</span>
          </div>

          <strong>{solution.visualTitle}</strong>

          <div className="solution-floating-status">
            <span />
            {solution.visualStatus}
          </div>
        </div>
      </div>

      <div className="solution-content">
        <div className="solution-category">
          <span className="solution-category-icon">
            <Icon size={17} />
          </span>
          {solution.category}
        </div>

        <h3>{solution.title}</h3>

        <p>{solution.description}</p>

        <ul className="solution-points">
          {solution.points.map((point) => (
            <li key={point}>
              <span className="solution-check">✓</span>
              {point}
            </li>
          ))}
        </ul>

        <a className="solution-link" href="/register">
          Explore Verity
          <ArrowUpRight size={18} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Solutions() {
  return (
    <section className="solutions-section" id="solutions">
      <div className="solutions-container">
        <motion.div
          className="solutions-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-eyebrow">
            <span />
            BUILT FOR REAL-WORLD VERIFICATION
          </span>

          <h2>
            One platform.
            <br />
            <span>Multiple possibilities.</span>
          </h2>

          <p>
            From academic credentials to business records, Verity helps
            organizations bring structure and clarity to document verification.
          </p>
        </motion.div>

        <motion.div
          className="solutions-list"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {solutions.map((solution, index) => (
            <SolutionItem
              key={solution.id}
              solution={solution}
              index={index}
            />
          ))}
        </motion.div>

        {/* <motion.div
          className="solutions-bottom-note"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="solutions-note-icon">
            <FileCheck2 size={20} />
          </span>
          <p>
            Verity provides AI-assisted indicators to support review.
            <strong> Final verification decisions remain human-led.</strong>
          </p>
        </motion.div> */}
      </div>
    </section>
  );
}
