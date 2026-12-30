import { useEffect, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  FileText,
  Clock,
  CheckCircle2,
  Eye,
  X,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Trash2,
  Trash,
} from "lucide-react";

import apiRequest from "../api";
import "./ReviewQueue.css";

function ReviewQueue() {
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCase, setSelectedCase] = useState(null);
  const [deletingCaseId, setDeletingCaseId] = useState(null);
  const [caseToDelete, setCaseToDelete] = useState(null);
  const [toast, setToast] = useState(null);
  const [caseDocuments, setCaseDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [documentsError, setDocumentsError] = useState("");

  useEffect(() => {
    const fetchCases = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/verification-cases");
        setCases(data.cases || []);
      } catch (err) {
        setError(err.message || "Failed to load verification cases.");
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);


  useEffect(() => {
  if (!toast) return;

  const timer = setTimeout(() => {
    setToast(null);
  }, 3500);

  return () => clearTimeout(timer);
}, [toast]);

  const pendingCases = cases.filter((item) => item.status === "pending");

  const inReviewCases = cases.filter((item) => item.status === "under_review");

  const completedToday = cases.filter((item) => {
    const isCompleted = ["approved", "rejected"].includes(item.status);

    if (!isCompleted || !item.updatedAt) return false;

    return (
      new Date(item.updatedAt).toDateString() === new Date().toDateString()
    );
  });

  const filteredCases = cases.filter((item) => {
    const matchesSearch =
      (item.applicantName || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.caseNumber || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && item.status === "pending") ||
      (filter === "In Review" && item.status === "under_review");

    return (
      matchesSearch &&
      matchesFilter &&
      ["pending", "under_review"].includes(item.status)
    );
  });

  const getStatusLabel = (status) => {
    const labels = {
      pending: "Pending",
      processing: "Processing",
      under_review: "In Review",
      approved: "Approved",
      rejected: "Rejected",
    };

    return labels[status] || status || "Unknown";
  };

  const formatDate = (date) => {
    if (!date) return "Unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Unavailable";
    }

    return parsedDate.toLocaleString();
  };

  const openCase = async (item) => {
    setSelectedCase(item);
    setCaseDocuments([]);
    setDocumentsError("");
    setDocumentsLoading(true);

    try {
      const data = await apiRequest(`/documents/case/${item._id}`);

      setCaseDocuments(data.documents || []);
    } catch (err) {
      setDocumentsError(err.message || "Failed to load case documents.");
    } finally {
      setDocumentsLoading(false);
    }
  };

  const closeCase = () => {
    setSelectedCase(null);
    setCaseDocuments([]);
    setDocumentsError("");
  };

const deleteCase = async () => {
  if (!caseToDelete) return;

  try {
    setDeletingCaseId(caseToDelete._id);

    await apiRequest(`/verification-cases/${caseToDelete._id}`, {
      method: "DELETE",
    });

    setCases((previousCases) =>
      previousCases.filter(
        (item) => item._id !== caseToDelete._id
      )
    );

    if (selectedCase?._id === caseToDelete._id) {
      closeCase();
    }

    setCaseToDelete(null);

    setToast({
      type: "success",
      message: "Verification case deleted successfully.",
    });

  } catch (err) {
    setToast({
      type: "error",
      message: err.message || "Failed to delete verification case.",
    });
  } finally {
    setDeletingCaseId(null);
  }
};

  const getAnalysisStatus = (document) => {
    const status = document.fraudAnalysis?.status || "pending";

    const labels = {
      pending: "Pending",
      processing: "Processing",
      completed: "Completed",
      failed: "Failed",
    };

    return labels[status] || status;
  };

  const getFindingText = (finding) => {
    if (typeof finding === "string") return finding;

    if (finding && typeof finding === "object") {
      return (
        finding.message ||
        finding.description ||
        finding.title ||
        JSON.stringify(finding)
      );
    }

    return String(finding);
  };

  return (
    <div className="review-page">
      <div className="review-page-header">
        <div>
          <span className="page-eyebrow">VERIFICATION WORKSPACE</span>
          <h1>Review Queue</h1>
          <p>Review pending verification cases and track their progress.</p>
        </div>

        <div className="review-header-badge">
          <Clock size={16} />
          Human review required
        </div>
      </div>

      <div className="review-stats-grid">
        <div className="review-stat-card">
          <div className="review-stat-icon pending-icon">
            <Clock size={20} />
          </div>
          <span>Pending Reviews</span>
          <h2>{pendingCases.length}</h2>
          <small>Awaiting reviewer action</small>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon progress-icon">
            <Eye size={20} />
          </div>
          <span>In Review</span>
          <h2>{inReviewCases.length}</h2>
          <small>Currently under review</small>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon completed-icon">
            <CheckCircle2 size={20} />
          </div>
          <span>Completed Today</span>
          <h2>{completedToday.length}</h2>
          <small>Approved or rejected today</small>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon high-icon">
            <FileText size={20} />
          </div>
          <span>Total Cases</span>
          <h2>{cases.length}</h2>
          <small>Cases in your organization</small>
        </div>
      </div>

      <div className="review-list-section">
        <div className="review-list-heading">
          <div>
            <h2>Cases Requiring Attention</h2>
            <p>Cases awaiting review or currently under review.</p>
          </div>

          <span className="review-total">{filteredCases.length} items</span>
        </div>

        <div className="review-toolbar">
          <div className="review-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search applicant or case ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="review-filter">
            <SlidersHorizontal size={17} />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Review">In Review</option>
            </select>
          </div>
        </div>

        <div className="review-cards">
          {loading ? (
            <div className="review-empty">
              <p>Loading verification cases...</p>
            </div>
          ) : error ? (
            <div className="review-empty">
              <AlertCircle size={28} />
              <p>{error}</p>
            </div>
          ) : filteredCases.length > 0 ? (
            filteredCases.map((item) => (
              <div className="review-card" key={item._id}>
                <div className="review-card-main">
                  <div className="review-document-icon">
                    <FileText size={23} />
                  </div>

                  <div className="review-document-info">
                    <div className="review-title-row">
                      <h3>{item.applicantName}</h3>
                    </div>

                    <p>{item.caseNumber || "Case number unavailable"}</p>

                    <span className="review-reason">
                      {item.description || "No additional description"}
                    </span>
                  </div>
                </div>

                <div className="review-card-details">
                  <div>
                    <span>Submitted</span>
                    <strong>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "Unavailable"}
                    </strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong className="review-status">
                      {getStatusLabel(item.status)}
                    </strong>
                  </div>
                </div>

                <div className="review-card-actions">
  <button
    className="review-open-button"
    onClick={() => openCase(item)}
  >
    <Eye size={15} />
    Open Case
  </button>

  <button
    className="review-delete-button"
    onClick={() => setCaseToDelete(item)}
    disabled={deletingCaseId === item._id}
  >
    {deletingCaseId === item._id ? (
      <Loader2 size={15} className="review-spinner" />
    ) : (
      <Trash2 size={15} />
    )}

    {deletingCaseId === item._id ? "Deleting..." : "Delete"}
  </button>
</div>
              </div>
            ))
          ) : (
            <div className="review-empty">
              <FileText size={30} />
              <h3>No pending reviews</h3>
              <p>No cases match your search or selected status.</p>
            </div>
          )}
        </div>
      </div>

      {/* Case Details Modal */}
      {selectedCase && (
        <div className="review-modal-overlay" onClick={closeCase}>
          <div className="review-modal" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal-header">
              <div>
                <span className="page-eyebrow">CASE DETAILS</span>
                <h2>{selectedCase.applicantName}</h2>
                <p>{selectedCase.caseNumber}</p>
              </div>

              <button
                className="review-modal-close"
                onClick={closeCase}
                aria-label="Close case details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="review-modal-body">
              <section className="review-detail-section">
                <h3>Applicant Information</h3>

                <div className="review-applicant-grid">
                  <div>
                    <span>Applicant Name</span>
                    <strong>{selectedCase.applicantName}</strong>
                  </div>

                  <div>
                    <span>Email Address</span>
                    <strong>
                      {selectedCase.applicantEmail || "Not provided"}
                    </strong>
                  </div>

                  <div>
                    <span>Case Status</span>
                    <strong>{getStatusLabel(selectedCase.status)}</strong>
                  </div>

                  <div>
                    <span>Created On</span>
                    <strong>{formatDate(selectedCase.createdAt)}</strong>
                  </div>
                </div>

                <div className="review-case-description">
                  <span>Description</span>
                  <p>
                    {selectedCase.description || "No description provided."}
                  </p>
                </div>
              </section>

              <section className="review-detail-section">
                <div className="review-section-heading">
                  <div>
                    <h3>Uploaded Documents</h3>
                    <p>Documents associated with this verification case.</p>
                  </div>

                  <span className="review-total">
                    {caseDocuments.length} documents
                  </span>
                </div>

                {documentsLoading ? (
                  <div className="review-modal-message">
                    <Loader2 size={22} className="review-spinner" />
                    <p>Loading documents...</p>
                  </div>
                ) : documentsError ? (
                  <div className="review-modal-message review-modal-error">
                    <AlertCircle size={22} />
                    <p>{documentsError}</p>
                  </div>
                ) : caseDocuments.length === 0 ? (
                  <div className="review-modal-message">
                    <FileText size={28} />
                    <p>No documents have been uploaded for this case.</p>
                  </div>
                ) : (
                  <div className="review-document-list">
                    {caseDocuments.map((document) => {
                      const analysis = document.fraudAnalysis || {};
                      const findings = Array.isArray(analysis.findings)
                        ? analysis.findings
                        : [];

                      return (
                        <div
                          className="review-document-item"
                          key={document._id}
                        >
                          <div className="review-uploaded-file">
                            <div className="review-document-icon">
                              <FileText size={21} />
                            </div>

                            <div>
                              <h4>{document.originalName}</h4>
                              <p>
                                {document.documentTypeId?.name ||
                                  "Document type unavailable"}
                              </p>
                              <small>
                                Uploaded: {formatDate(document.createdAt)}
                              </small>
                            </div>
                          </div>

                          <div className="review-analysis-status">
                            <span>Analysis Status</span>
                            <strong>{getAnalysisStatus(document)}</strong>
                          </div>

                          <div className="review-analysis-report">
                            <h4>
                              <ShieldCheck size={17} />
                              Automated Analysis Report
                            </h4>

                            <div className="review-analysis-grid">
                              <div>
                                <span>Integrity Check</span>
                                <strong>
                                  {analysis.integrityAnalysis?.success === true
                                    ? "Completed"
                                    : analysis.integrityAnalysis?.success ===
                                        false
                                      ? "Unsuccessful"
                                      : "Unavailable"}
                                </strong>
                              </div>

                              <div>
                                <span>Duplicate Check</span>
                                <strong>
                                  {analysis.duplicateAnalysis?.is_duplicate ===
                                  true
                                    ? "Duplicate detected"
                                    : analysis.duplicateAnalysis
                                          ?.is_duplicate === false
                                      ? "No exact duplicate"
                                      : "Unavailable"}
                                </strong>
                              </div>

                              <div>
                                <span>Perceptual Analysis</span>
                                <strong>
                                  {analysis.perceptualAnalysis?.success === true
                                    ? "Completed"
                                    : analysis.perceptualAnalysis?.success ===
                                        false
                                      ? "Unsuccessful"
                                      : "Unavailable"}
                                </strong>
                              </div>

                              <div>
                                <span>Noise Analysis</span>
                                <strong>
                                  {analysis.noiseAnalysis?.success === true
                                    ? "Completed"
                                    : analysis.noiseAnalysis?.success === false
                                      ? "Unsuccessful"
                                      : "Unavailable"}
                                </strong>
                              </div>
                            </div>

                            <div className="review-analysis-flag">
                              <span>Human Review Required</span>
                              <strong>
                                {analysis.reviewRequired === true
                                  ? "Yes"
                                  : analysis.reviewRequired === false
                                    ? "No"
                                    : "Not available"}
                              </strong>
                            </div>

                            {/* Extracted Document Text */}
                            {analysis.integrityAnalysis?.pages?.length > 0 && (
                              <div className="review-extracted-text">
                                <h5>Extracted Document Text</h5>

                                {analysis.integrityAnalysis.pages.map(
                                  (page) => {
                                    const extractedText =
                                      page.ocr_text ||
                                      page.native_text ||
                                      page.text ||
                                      "";

                                    return (
                                      <div
                                        className="review-extracted-page"
                                        key={page.page_number}
                                      >
                                        <div className="review-extracted-page-header">
                                          <strong>
                                            Page {page.page_number}
                                          </strong>

                                          <span>
                                            {page.ocr_used
                                              ? "OCR Extracted"
                                              : page.text_source === "native"
                                                ? "Native PDF Text"
                                                : "No Text Source"}
                                          </span>
                                        </div>

                                        <p>
                                          {extractedText.trim() ||
                                            "No text could be extracted from this page."}
                                        </p>
                                      </div>
                                    );
                                  },
                                )}
                              </div>
                            )}

                            {/* Image OCR Results */}
                            {!analysis.integrityAnalysis?.pages?.length &&
                              analysis.integrityAnalysis?.ocr_analysis && (
                                <div className="review-extracted-text">
                                  <h5>Extracted Document Text</h5>

                                  <div className="review-extracted-page">
                                    <div className="review-extracted-page-header">
                                      <strong>Image OCR</strong>
                                      <span>OCR Extracted</span>
                                    </div>

                                    <p>
                                      {analysis.integrityAnalysis.ocr_analysis
                                        .extracted_text ||
                                        "No text could be extracted from this image."}
                                    </p>
                                  </div>
                                </div>
                              )}

                            {findings.length > 0 && (
                              <div className="review-findings">
                                <h5>Analysis Findings</h5>
                                <ul>
                                  {findings.map((finding, index) => (
                                    <li key={index}>
                                      {getFindingText(finding)}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {analysis.error && (
                              <div className="review-analysis-error">
                                <AlertCircle size={16} />
                                <p>{analysis.error}</p>
                              </div>
                            )}

                            {analysis.status === "completed" &&
                              findings.length === 0 &&
                              !analysis.error && (
                                <p className="review-no-findings">
                                  No findings were generated by the current
                                  analysis engine. This does not confirm that
                                  the document is genuine.
                                </p>
                              )}

                            {analysis.status === "pending" && (
                              <p className="review-no-findings">
                                Analysis has not started yet.
                              </p>
                            )}

                            {analysis.status === "processing" && (
                              <p className="review-no-findings">
                                Analysis is currently processing.
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>

            <div className="review-modal-footer">
              <button className="review-modal-done" onClick={closeCase}>
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
            {/* Delete Confirmation Modal */}
      {caseToDelete && (
        <div
          className="review-delete-overlay"
          onClick={() => {
            if (!deletingCaseId) setCaseToDelete(null);
          }}
        >
          <div
            className="review-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="review-delete-icon">
              <Trash size={26} />
            </div>

            <h2>Delete Verification Case?</h2>

            <p>
              Are you sure you want to permanently delete this
              verification case?
            </p>

            <div className="review-delete-case-info">
              <span>Applicant</span>
              <strong>{caseToDelete.applicantName}</strong>

              <span>Case ID</span>
              <strong>{caseToDelete.caseNumber}</strong>
            </div>

            <div className="review-delete-warning">
              <AlertCircle size={17} />
              <span>
                All documents and associated analysis records
                will also be permanently deleted. This action
                cannot be undone.
              </span>
            </div>

            <div className="review-delete-modal-actions">
              <button
                className="review-cancel-delete"
                onClick={() => setCaseToDelete(null)}
                disabled={Boolean(deletingCaseId)}
              >
                Cancel
              </button>

              <button
                className="review-confirm-delete"
                onClick={deleteCase}
                disabled={Boolean(deletingCaseId)}
              >
                {deletingCaseId ? (
                  <>
                    <Loader2 size={16} className="review-spinner" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete Permanently
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Toast Notification */}
{toast && (
  <div className={`review-toast ${toast.type}`}>
    {toast.type === "success" ? (
      <CheckCircle2 size={20} />
    ) : (
      <AlertCircle size={20} />
    )}

    <span>{toast.message}</span>

    <button
      onClick={() => setToast(null)}
      aria-label="Close notification"
    >
      <X size={17} />
    </button>
  </div>
)}
    </div>
  );
}

export default ReviewQueue;
