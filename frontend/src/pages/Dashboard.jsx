
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  ShieldCheck,
  Clock3,
  FolderKanban,
  ArrowRight,
  MoreHorizontal,
  Activity,
} from "lucide-react";

import apiRequest from "../api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [documentData, caseData] = await Promise.all([
          apiRequest("/documents"),
          apiRequest("/verification-cases"),
        ]);

        setDocuments(documentData.documents || []);
        setCases(caseData.cases || []);
      } catch (err) {
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = useMemo(() => {
    const pending = cases.filter(
      (item) => item.status === "pending"
    ).length;

    const inReview = cases.filter(
      (item) => item.status === "under_review"
    ).length;

    const approved = cases.filter(
      (item) => item.status === "approved"
    ).length;

    const rejected = cases.filter(
      (item) => item.status === "rejected"
    ).length;

    const closed = approved + rejected;

    const completionRate =
      cases.length > 0
        ? Math.round((closed / cases.length) * 100)
        : 0;

    return {
      totalDocuments: documents.length,
      totalCases: cases.length,
      pending,
      inReview,
      approved,
      rejected,
      closed,
      completionRate,
    };
  }, [documents, cases]);

  const recentCases = useMemo(() => {
    return [...cases]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      )
      .slice(0, 5);
  }, [cases]);

  const getDocumentTypes = (caseId) => {
    const types = documents
      .filter((doc) => {
        const linkedCase = doc.verificationCaseId;
        const linkedId =
          typeof linkedCase === "object"
            ? linkedCase?._id
            : linkedCase;

        return String(linkedId) === String(caseId);
      })
      .map((doc) => doc.documentTypeId?.name)
      .filter(Boolean);

    return [...new Set(types)].join(", ") || "Not uploaded";
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: "Pending",
      processing: "Processing",
      under_review: "Under Review",
      approved: "Approved",
      rejected: "Rejected",
    };

    return labels[status] || status || "Unknown";
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const completionStyle = {
    background: `conic-gradient(#20B8A5 ${
      stats.completionRate * 3.6
    }deg, rgba(255,255,255,0.09) 0deg)`,
  };

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <p className="welcome-label">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="page-description">
            Monitor your organization's document verification activities.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/workspace/cases")}
        >
          <FileText size={17} />
          Create Verification Case
        </button>
      </div>

      {loading ? (
        <div className="dashboard-panel">
          <p>Loading dashboard data...</p>
        </div>
      ) : error ? (
        <div className="dashboard-panel">
          <p className="dashboard-error">{error}</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            {[
              {
                title: "Total Documents",
                value: stats.totalDocuments,
                description: "Actual uploaded documents",
                icon: FileText,
                color: "teal",
              },
              {
                title: "Total Cases",
                value: stats.totalCases,
                description: "Organization verification cases",
                icon: FolderKanban,
                color: "green",
              },
              {
                title: "Pending Reviews",
                value: stats.pending,
                description: "Awaiting reviewer action",
                icon: Clock3,
                color: "orange",
              },
              {
                title: "Approved Cases",
                value: stats.approved,
                description: "Cases marked approved",
                icon: ShieldCheck,
                color: "red",
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-card-top">
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="stat-title">{stat.title}</p>
                  <h2>{stat.value}</h2>

                  <div className="stat-footer">
                    <span className="stat-description">
                      {stat.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="dashboard-lower-grid">
            <section className="dashboard-panel recent-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Verification Cases</h3>
                  <p>Latest cases from your organization</p>
                </div>

                <button
                  className="text-button"
                  onClick={() => navigate("/workspace/cases")}
                >
                  View all <ArrowRight size={15} />
                </button>
              </div>

              <div className="table-wrapper">
                <table className="cases-table">
                  <thead>
                    <tr>
                      <th>CASE ID</th>
                      <th>APPLICANT</th>
                      <th>DOCUMENT</th>
                      <th>DATE</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentCases.length > 0 ? (
                      recentCases.map((item) => (
                        <tr key={item._id}>
                          <td className="case-id">
                            {item.caseNumber || "—"}
                          </td>
                          <td>{item.applicantName || "—"}</td>
                          <td>{getDocumentTypes(item._id)}</td>
                          <td>{formatDate(item.createdAt)}</td>
                          <td>
                            <span
                              className={`status-badge ${
                                (item.status || "unknown").replaceAll(
                                  "_",
                                  "-"
                                )
                              }`}
                            >
                              {getStatusLabel(item.status)}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="dashboard-table-empty">
                          No verification cases have been created yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="dashboard-panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h3>Verification Activity</h3>
                  <p>Current case status summary</p>
                </div>
                <Activity size={19} color="#20B8A5" />
              </div>

              <div className="activity-content">
                <div
                  className="activity-circle"
                  style={completionStyle}
                >
                  <div>
                    <strong>{stats.completionRate}%</strong>
                    <span>Closed Cases</span>
                  </div>
                </div>

                <div className="activity-legend">
                  <div>
                    <span className="legend-dot verified-dot"></span>
                    <span>Approved</span>
                    <strong>{stats.approved}</strong>
                  </div>

                  <div>
                    <span className="legend-dot pending-dot"></span>
                    <span>Pending</span>
                    <strong>{stats.pending}</strong>
                  </div>

                  <div>
                    <span className="legend-dot flagged-dot"></span>
                    <span>In Review</span>
                    <strong>{stats.inReview}</strong>
                  </div>

                  <div>
                    <span className="legend-dot"></span>
                    <span>Rejected</span>
                    <strong>{stats.rejected}</strong>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section className="fraud-alert-panel">
            <div className="fraud-alert-icon">
              <ShieldCheck size={22} />
            </div>

            <div className="fraud-alert-content">
              <h3>Document Integrity</h3>
              <p>
                SHA-256 file hashing is implemented during document
                uploads to identify duplicate files within an organization.
                Automated fraud risk analysis is not yet connected.
              </p>
            </div>

            <button
              className="text-button"
              onClick={() => navigate("/workspace/fraud-analysis")}
            >
              View details <ArrowRight size={15} />
            </button>
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
