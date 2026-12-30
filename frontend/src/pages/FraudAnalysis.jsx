
import { useEffect, useState } from "react";
import {
  Search,
  FileText,
  AlertTriangle,
  Clock,
  Fingerprint,
  Image,
  FileSearch,
  ShieldCheck,
  CheckCircle,
  XCircle,
  ChevronDown,
} from "lucide-react";

import apiRequest from "../api";
import "./FraudAnalysis.css";

function FraudAnalysis() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/documents");
        setDocuments(data.documents || []);
      } catch (err) {
        setError(err.message || "Unable to load documents.");
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const getName = (doc) =>
    doc.originalName || "Unnamed document";

  const getApplicant = (doc) =>
    doc.verificationCaseId?.applicantName || "—";

  const getCaseNumber = (doc) =>
    doc.verificationCaseId?.caseNumber || "—";

  const getAnalysis = (doc) =>
    doc.fraudAnalysis || {};

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—";

  const completedCount = documents.filter(
    (doc) => getAnalysis(doc).status === "completed"
  ).length;

  const failedCount = documents.filter(
    (doc) => getAnalysis(doc).status === "failed"
  ).length;

  const pendingCount = documents.filter(
    (doc) =>
      !getAnalysis(doc).status ||
      ["pending", "processing"].includes(getAnalysis(doc).status)
  ).length;

  const reviewCount = documents.filter(
    (doc) => getAnalysis(doc).reviewRequired === true
  ).length;

  const filteredDocuments = documents.filter((doc) => {
    const query = search.toLowerCase();

    return (
      getName(doc).toLowerCase().includes(query) ||
      getApplicant(doc).toLowerCase().includes(query) ||
      getCaseNumber(doc).toLowerCase().includes(query)
    );
  });

  const StatusBadge = ({ status }) => {
    const styles = {
      completed: { color: "#16a34a", label: "Completed" },
      failed: { color: "#dc2626", label: "Failed" },
      processing: { color: "#d97706", label: "Processing" },
      pending: { color: "#64748b", label: "Pending" },
    };

    const current = styles[status] || styles.pending;

    return (
      <span style={{
        color: current.color,
        fontWeight: 600,
        fontSize: "13px"
      }}>
        {current.label}
      </span>
    );
  };

  const Result = ({ label, value }) => (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      gap: "12px",
      padding: "9px 0",
      borderBottom: "1px solid rgba(128,128,128,0.15)"
    }}>
      <span>{label}</span>
      <strong>{String(value)}</strong>
    </div>
  );

  return (
    <div className="fraud-page">
      <div className="page-heading">
        <div>
          <p className="welcome-label">DOCUMENT INTELLIGENCE</p>
          <h1>Fraud Analysis</h1>
          <p className="page-description">
            Monitor document integrity and review actual analysis results.
          </p>
        </div>
      </div>

      <div className="analysis-notice">
        <div className="analysis-notice-icon">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h3>Automated Analysis Connected</h3>
          <p>
            Verity is connected to its Python analysis engine.
            Image documents are analyzed automatically.
            PDF analysis is not currently supported.
          </p>
        </div>
      </div>

      {error && (
        <p className="fraud-error">{error}</p>
      )}

      <div className="fraud-stats-grid">
        <div className="fraud-stat-card">
          <div className="fraud-stat-icon teal">
            <FileSearch size={21} />
          </div>
          <span>Uploaded Documents</span>
          <strong>{documents.length}</strong>
          <small>Actual uploaded documents</small>
        </div>

        <div className="fraud-stat-card">
          <div className="fraud-stat-icon teal">
            <CheckCircle size={21} />
          </div>
          <span>Completed Analyses</span>
          <strong>{completedCount}</strong>
          <small>Successfully analyzed documents</small>
        </div>

        <div className="fraud-stat-card">
          <div className="fraud-stat-icon orange">
            <Clock size={21} />
          </div>
          <span>Pending Analyses</span>
          <strong>{pendingCount}</strong>
          <small>Awaiting analysis</small>
        </div>

        <div className="fraud-stat-card">
          <div className="fraud-stat-icon orange">
            <AlertTriangle size={21} />
          </div>
          <span>Review Required</span>
          <strong>{reviewCount}</strong>
          <small>Documents flagged for human review</small>
        </div>
      </div>

      <section className="integrity-section">
        <div className="section-heading">
          <div>
            <h2>Analysis Capabilities</h2>
            <p>Checks currently available in the Python engine.</p>
          </div>
        </div>

        <div className="integrity-grid">
          <div className="integrity-card">
            <Fingerprint size={23} />
            <h3>SHA-256 Hash</h3>
            <p>
              Calculates file hashes and detects exact duplicates.
            </p>
            <span className="integrity-tag">Implemented</span>
          </div>

          <div className="integrity-card">
            <Image size={23} />
            <h3>Image Integrity</h3>
            <p>
              Checks image dimensions, format and embedded metadata.
            </p>
            <span className="integrity-tag">Implemented</span>
          </div>

          <div className="integrity-card">
            <FileSearch size={23} />
            <h3>Noise Analysis</h3>
            <p>
              Measures regional image noise for further investigation.
            </p>
            <span className="integrity-tag">Implemented</span>
          </div>

          <div className="integrity-card">
            <ShieldCheck size={23} />
            <h3>Perceptual Hash</h3>
            <p>
              Generates image fingerprints for future similarity comparisons.
            </p>
            <span className="integrity-tag">Implemented</span>
          </div>
        </div>
      </section>

      <section className="analysis-history">
        <div className="analysis-history-heading">
          <div>
            <h2>Document Analysis Reports</h2>
            <p>
              Actual analysis results retrieved from MongoDB.
            </p>
          </div>

          <div className="analysis-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="analysis-list">
          {loading ? (
            <div className="analysis-empty">
              Loading analysis reports...
            </div>
          ) : filteredDocuments.length > 0 ? (
            filteredDocuments.map((doc) => {
              const analysis = getAnalysis(doc);

              return (
                <div className="analysis-item" key={doc._id}>
                  <div className="analysis-file-icon">
                    <FileText size={21} />
                  </div>

                  <div className="analysis-document-info">
                    <strong>{getName(doc)}</strong>
                    <span>
                      {getApplicant(doc)} · {getCaseNumber(doc)}
                    </span>
                  </div>

                  <div className="analysis-risk">
                    <span>Uploaded</span>
                    <strong>{formatDate(doc.createdAt)}</strong>
                  </div>

                  <StatusBadge status={analysis.status} />

                  <details style={{ width: "100%", marginTop: "12px" }}>
                    <summary style={{
                      cursor: "pointer",
                      padding: "10px 0",
                      fontWeight: 600
                    }}>
                      <ChevronDown size={15} style={{
                        display: "inline",
                        verticalAlign: "middle"
                      }} /> View Analysis Report
                    </summary>

                    <div style={{
                      padding: "12px",
                      marginTop: "8px",
                      borderRadius: "10px",
                      background: "rgba(128,128,128,0.07)"
                    }}>
                      <Result
                        label="Analysis Status"
                        value={analysis.status || "Not started"}
                      />

                      <Result
                        label="Integrity Analysis"
                        value={
                          analysis.integrityAnalysis?.success
                            ? "Successful"
                            : "Unavailable"
                        }
                      />

                      <Result
                        label="Exact Duplicate"
                        value={
                          analysis.duplicateAnalysis?.is_duplicate === undefined
                            ? "Unavailable"
                            : analysis.duplicateAnalysis.is_duplicate
                              ? "Yes"
                              : "No"
                        }
                      />

                      <Result
                        label="Perceptual Hash"
                        value={
                          analysis.perceptualAnalysis?.success
                            ? analysis.perceptualAnalysis.perceptual_hash
                            : "Unavailable"
                        }
                      />

                      <Result
                        label="Noise Analysis"
                        value={
                          analysis.noiseAnalysis?.success
                            ? `Average noise: ${analysis.noiseAnalysis.average_noise}`
                            : "Unavailable"
                        }
                      />

                      <Result
                        label="Review Required"
                        value={analysis.reviewRequired ? "Yes" : "No"}
                      />

                      <Result
                        label="Analyzed At"
                        value={formatDate(analysis.analyzedAt)}
                      />

                      {analysis.findings?.length > 0 ? (
                        <div style={{ marginTop: "15px" }}>
                          <strong>Analysis Findings</strong>

                          {analysis.findings.map((finding, index) => (
                            <div key={index} style={{
                              padding: "10px",
                              marginTop: "8px",
                              borderRadius: "8px",
                              background: "rgba(220,38,38,0.06)"
                            }}>
                              <strong>
                                {finding.type} · {finding.severity}
                              </strong>
                              <p>{finding.message}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p style={{ marginTop: "12px" }}>
                          No findings generated by the current analysis.
                        </p>
                      )}

                      {analysis.error && (
                        <p style={{ color: "#dc2626", marginTop: "12px" }}>
                          Analysis error: {analysis.error}
                        </p>
                      )}
                    </div>
                  </details>
                </div>
              );
            })
          ) : (
            <div className="analysis-empty">
              <AlertTriangle size={25} />
              <p>
                {documents.length === 0
                  ? "No documents have been uploaded yet."
                  : "No matching documents found."}
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="fraud-disclaimer">
        Analysis indicators are preliminary signals, not proof of forgery.
        Final verification decisions must involve human review.
      </p>
    </div>
  );
}

export default FraudAnalysis;
