
import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  FileText,
  FileImage,
  Download,
  Eye,
  MoreHorizontal,
} from "lucide-react";

import apiRequest from "../api";
import "./AllDocuments.css";

function AllDocuments() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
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

  const getDocumentName = (doc) => doc.originalName || "Unnamed document";

  const getDocumentType = (doc) =>
    doc.documentTypeId?.name || "Unknown type";

  const getApplicant = (doc) =>
    doc.verificationCaseId?.applicantName || "—";

  const getCaseNumber = (doc) =>
    doc.verificationCaseId?.caseNumber || "—";

  const getStatus = (doc) => doc.status || "Uploaded";

  const formatStatus = (status) =>
    status.replaceAll("_", " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—";

  const getFormat = (doc) => {
    if (doc.mimeType?.includes("pdf")) return "PDF";
    if (doc.mimeType?.includes("png")) return "PNG";
    if (doc.mimeType?.includes("jpeg") || doc.mimeType?.includes("jpg"))
      return "JPG";

    return getDocumentName(doc).split(".").pop()?.toUpperCase() || "FILE";
  };

  const documentTypes = [
    ...new Set(documents.map(getDocumentType)),
  ];

  const filteredDocuments = documents.filter((doc) => {
    const query = search.toLowerCase();

    const matchesSearch =
      getDocumentName(doc).toLowerCase().includes(query) ||
      getApplicant(doc).toLowerCase().includes(query) ||
      getCaseNumber(doc).toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || getStatus(doc) === statusFilter;

    const matchesType =
      typeFilter === "All" || getDocumentType(doc) === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const verifiedCount = documents.filter((doc) =>
    ["verified", "approved", "completed"].includes(
      getStatus(doc).toLowerCase()
    )
  ).length;

  const processingCount = documents.filter((doc) =>
    ["processing", "under_review"].includes(
      getStatus(doc).toLowerCase()
    )
  ).length;

  const attentionCount = documents.filter((doc) =>
    ["flagged", "rejected", "needs_review"].includes(
      getStatus(doc).toLowerCase()
    )
  ).length;

  return (
    <div className="documents-page">
      <div className="page-heading">
        <div>
          <p className="welcome-label">DOCUMENT MANAGEMENT</p>
          <h1>All Documents</h1>
          <p className="page-description">
            View and manage documents uploaded to your organization.
          </p>
        </div>
      </div>

      {error && <p className="documents-error">{error}</p>}

      <div className="documents-summary">
        <div className="document-stat">
          <span>Total Documents</span>
          <strong>{documents.length}</strong>
        </div>
        <div className="document-stat">
          <span>Verified</span>
          <strong>{verifiedCount}</strong>
        </div>
        <div className="document-stat">
          <span>Processing</span>
          <strong>{processingCount}</strong>
        </div>
        <div className="document-stat">
          <span>Needs Attention</span>
          <strong>{attentionCount}</strong>
        </div>
      </div>

      <section className="documents-panel">
        <div className="documents-toolbar">
          <div className="documents-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search documents, applicants or case ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="documents-filter">
            <Filter size={16} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {[...new Set(documents.map(getStatus))].map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <select
            className="document-type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            {documentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="documents-table-wrapper">
          <table className="documents-table">
            <thead>
              <tr>
                <th>DOCUMENT</th>
                <th>APPLICANT</th>
                <th>CASE ID</th>
                <th>UPLOAD DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="documents-empty">
                    Loading documents...
                  </td>
                </tr>
              ) : filteredDocuments.length > 0 ? (
                filteredDocuments.map((doc) => {
                  const status = getStatus(doc);
                  const format = getFormat(doc);

                  return (
                    <tr key={doc._id}>
                      <td>
                        <div className="document-name-cell">
                          <div className="document-file-icon">
                            {format === "PDF" ? (
                              <FileText size={20} />
                            ) : (
                              <FileImage size={20} />
                            )}
                          </div>

                          <div>
                            <strong>{getDocumentName(doc)}</strong>
                            <span>
                              {getDocumentType(doc)} · {format}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>{getApplicant(doc)}</td>
                      <td className="document-case-id">
                        {getCaseNumber(doc)}
                      </td>
                      <td>{formatDate(doc.createdAt)}</td>

                      <td>
                        <span
                          className={`document-status ${status
                            .toLowerCase()
                            .replaceAll("_", "-")}`}
                        >
                          {formatStatus(status)}
                        </span>
                      </td>

                      <td>
                        <button
                          className="document-action"
                          aria-label="View document"
                          title="Document viewing will be available after secure access is implemented"
                          disabled
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="document-action"
                          aria-label="Download document"
                          title="Secure download will be implemented next"
                          disabled
                        >
                          <Download size={16} />
                        </button>

                        <button
                          className="document-action"
                          aria-label="More options"
                          title="More options"
                          disabled
                        >
                          <MoreHorizontal size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="documents-empty">
                    <FileText size={28} />
                    <p>
                      {documents.length === 0
                        ? "No documents have been uploaded yet."
                        : "No documents match your search or filters."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="documents-pagination">
          Showing {filteredDocuments.length} of {documents.length} documents
        </div>
      </section>
    </div>
  );
}

export default AllDocuments;
