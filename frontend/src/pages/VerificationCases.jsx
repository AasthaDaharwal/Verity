
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Filter,
  Eye,
  MoreHorizontal,
  FolderKanban,
  X,
} from "lucide-react";
import apiRequest from "../api";
import "./VerificationCases.css";

const statusLabels = {
  pending: "Pending",
  processing: "Processing",
  under_review: "Under Review",
  approved: "Approved",
  rejected: "Rejected",
};

function VerificationCases() {
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    applicantName: "",
    applicantEmail: "",
    description: "",
  });

  const loadCases = async () => {
    try {
      setError("");
      const data = await apiRequest("/verification-cases");
      setCases(data.cases || []);
    } catch (err) {
      setError(err.message || "Unable to load verification cases.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, []);

  const handleCreateCase = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await apiRequest("/verification-cases", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setForm({
        applicantName: "",
        applicantEmail: "",
        description: "",
      });

      setShowForm(false);
      await loadCases();
    } catch (err) {
      setError(err.message || "Unable to create case.");
    } finally {
      setSaving(false);
    }
  };

  const filteredCases = cases.filter((item) => {
    const applicant = item.applicantName || "";
    const caseNumber = item.caseNumber || "";
    const email = item.applicantEmail || "";
    const status = item.status || "pending";

    const matchesSearch =
      applicant.toLowerCase().includes(search.toLowerCase()) ||
      caseNumber.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const countStatus = (status) =>
    cases.filter((item) => item.status === status).length;

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—";

  return (
    <div className="cases-page">
      <div className="page-heading">
        <div>
          <p className="welcome-label">WORKSPACE</p>
          <h1>Verification Cases</h1>
          <p className="page-description">
            Manage and track your document verification cases.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={17} />
          Create New Case
        </button>
      </div>

      {error && <p className="cases-error">{error}</p>}

      <div className="cases-summary">
        <div>
          <span>Total Cases</span>
          <strong>{cases.length}</strong>
        </div>
        <div>
          <span>Pending</span>
          <strong>{countStatus("pending")}</strong>
        </div>
        <div>
          <span>Under Review</span>
          <strong>{countStatus("under_review")}</strong>
        </div>
        <div>
          <span>Approved</span>
          <strong>{countStatus("approved")}</strong>
        </div>
      </div>

      <section className="cases-panel">
        <div className="cases-toolbar">
          <div className="cases-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by applicant or case ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="cases-filter">
            <Filter size={16} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="cases-table-wrapper">
          <table className="cases-list-table">
            <thead>
              <tr>
                <th>CASE ID</th>
                <th>APPLICANT</th>
                <th>DOCUMENT TYPE</th>
                <th>CREATED DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="empty-cases">
                    Loading cases...
                  </td>
                </tr>
              ) : filteredCases.length > 0 ? (
                filteredCases.map((item) => (
                  <tr key={item._id}>
                    <td className="case-id-cell">{item.caseNumber}</td>

                    <td>
                      <div className="applicant-cell">
                        <strong>{item.applicantName}</strong>
                        <span>{item.applicantEmail || "No email provided"}</span>
                      </div>
                    </td>

                    <td>Not uploaded</td>
                    <td>{formatDate(item.createdAt)}</td>

                    <td>
                      <span
                        className={`status-badge ${(item.status || "pending").replaceAll("_", "-")}`}
                      >
                        {statusLabels[item.status] || "Pending"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="case-action-button"
                        aria-label="View case"
                        title="View case"
                        onClick={() =>
                          alert(`Case: ${item.caseNumber}`)
                        }
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="case-action-button"
                        aria-label="More options"
                        title="More options"
                      >
                        <MoreHorizontal size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-cases">
                    <FolderKanban size={28} />
                    <p>
                      {cases.length === 0
                        ? "No verification cases yet. Create your first case."
                        : "No verification cases found."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="cases-pagination">
          Showing {filteredCases.length} of {cases.length} cases
        </div>
      </section>

      {showForm && (
        <div className="case-modal-overlay">
          <div className="case-modal">
            <div className="case-modal-heading">
              <div>
                <h2>Create Verification Case</h2>
                <p>Enter the applicant's details to get started.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="case-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateCase}>
              <label>Applicant Name *</label>
              <input
                type="text"
                required
                value={form.applicantName}
                onChange={(e) =>
                  setForm({ ...form, applicantName: e.target.value })
                }
                placeholder="Enter applicant name"
              />

              <label>Email Address</label>
              <input
                type="email"
                value={form.applicantEmail}
                onChange={(e) =>
                  setForm({ ...form, applicantEmail: e.target.value })
                }
                placeholder="Enter applicant email"
              />

              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Add case details..."
                rows="3"
              />

              <div className="case-modal-actions">
                <button
                  type="button"
                  className="case-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Creating..." : "Create Case"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerificationCases;
