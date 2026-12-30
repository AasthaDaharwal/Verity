
import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

import {
  TrendingUp,
  FileText,
  ShieldCheck,
  Clock,
  Download,
  FolderKanban,
} from "lucide-react";

import apiRequest from "../api";
import "./Analytics.css";

const getLastSixMonths = () => {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      month: date.toLocaleString("en-IN", { month: "short" }),
      year: date.getFullYear(),
      monthIndex: date.getMonth(),
      documents: 0,
    });
  }

  return months;
};

function Analytics() {
  const [documents, setDocuments] = useState([]);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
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
        setError(err.message || "Unable to load analytics data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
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

    return {
      totalDocuments: documents.length,
      totalCases: cases.length,
      pending,
      inReview,
      approved,
      rejected,
    };
  }, [documents, cases]);

  const monthlyData = useMemo(() => {
    const months = getLastSixMonths();

    documents.forEach((doc) => {
      if (!doc.createdAt) return;

      const date = new Date(doc.createdAt);

      const month = months.find(
        (item) =>
          item.monthIndex === date.getMonth() &&
          item.year === date.getFullYear()
      );

      if (month) month.documents += 1;
    });

    return months;
  }, [documents]);

  const documentTypeData = useMemo(() => {
    const counts = {};

    documents.forEach((doc) => {
      const type = doc.documentTypeId?.name || "Uncategorized";
      counts[type] = (counts[type] || 0) + 1;
    });

    return Object.entries(counts).map(([type, count]) => ({
      type,
      count,
    }));
  }, [documents]);

  const weeklyData = useMemo(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const counts = days.map((day) => ({ day, cases: 0 }));

    cases.forEach((item) => {
      if (!item.createdAt) return;

      const dayIndex = new Date(item.createdAt).getDay();
      counts[dayIndex].cases += 1;
    });

    return [...counts.slice(1), counts[0]];
  }, [cases]);

  const exportCSV = () => {
    const rows = [
      ["Record Type", "Name", "Case Number", "Status", "Created At"],
      ...documents.map((doc) => [
        "Document",
        doc.originalName || "",
        doc.verificationCaseId?.caseNumber || "",
        doc.processingStatus || "Uploaded",
        doc.createdAt || "",
      ]),
      ...cases.map((item) => [
        "Verification Case",
        item.applicantName || "",
        item.caseNumber || "",
        item.status || "",
        item.createdAt || "",
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "verity-analytics-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <span className="page-eyebrow">PERFORMANCE OVERVIEW</span>
          <h1>Analytics & Reports</h1>
          <p>
            Monitor your organization's actual verification activity.
          </p>
        </div>

        <div className="analytics-header-actions">
          <button
            className="analytics-export-button"
            onClick={exportCSV}
            disabled={loading || !!error}
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      {loading ? (
        <div className="analytics-panel">
          <p>Loading analytics...</p>
        </div>
      ) : error ? (
        <div className="analytics-panel">
          <p className="analytics-error">{error}</p>
        </div>
      ) : (
        <>
          <div className="analytics-stats-grid">
            <div className="analytics-stat-card">
              <div className="analytics-stat-top">
                <div className="analytics-icon teal-bg">
                  <FileText size={20} />
                </div>
              </div>
              <span>Total Documents</span>
              <h2>{stats.totalDocuments}</h2>
              <small>Actual uploaded documents</small>
            </div>

            <div className="analytics-stat-card">
              <div className="analytics-stat-top">
                <div className="analytics-icon green-bg">
                  <FolderKanban size={20} />
                </div>
              </div>
              <span>Total Cases</span>
              <h2>{stats.totalCases}</h2>
              <small>Organization verification cases</small>
            </div>

            <div className="analytics-stat-card">
              <div className="analytics-stat-top">
                <div className="analytics-icon orange-bg">
                  <Clock size={20} />
                </div>
              </div>
              <span>Pending Cases</span>
              <h2>{stats.pending}</h2>
              <small>Awaiting action</small>
            </div>

            <div className="analytics-stat-card">
              <div className="analytics-stat-top">
                <div className="analytics-icon purple-bg">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <span>Approved Cases</span>
              <h2>{stats.approved}</h2>
              <small>Cases marked approved</small>
            </div>
          </div>

          <div className="analytics-main-grid">
            <div className="analytics-panel monthly-panel">
              <div className="analytics-panel-header">
                <div>
                  <h2>Document Upload Trends</h2>
                  <p>Actual uploads during the last six months</p>
                </div>
                <span className="analytics-chart-label">6 Months</span>
              </div>

              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E8EFED"
                    />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="documents"
                      name="Documents Uploaded"
                      fill="#20B8A5"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <div>
                  <h2>Case Status Overview</h2>
                  <p>Actual verification case counts</p>
                </div>
              </div>

              <div className="analytics-status-list">
                <div>
                  <span>Pending</span>
                  <strong>{stats.pending}</strong>
                </div>
                <div>
                  <span>In Review</span>
                  <strong>{stats.inReview}</strong>
                </div>
                <div>
                  <span>Approved</span>
                  <strong>{stats.approved}</strong>
                </div>
                <div>
                  <span>Rejected</span>
                  <strong>{stats.rejected}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="analytics-bottom-grid">
            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <div>
                  <h2>Documents by Type</h2>
                  <p>Breakdown of actual uploaded documents</p>
                </div>
              </div>

              <div className="analytics-chart document-type-chart">
                {documentTypeData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={documentTypeData}
                      layout="vertical"
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        horizontal={false}
                        stroke="#E8EFED"
                      />
                      <XAxis type="number" allowDecimals={false} />
                      <YAxis
                        type="category"
                        dataKey="type"
                        width={100}
                      />
                      <Tooltip />
                      <Bar
                        dataKey="count"
                        name="Documents"
                        fill="#20B8A5"
                        radius={[0, 5, 5, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p>No document type data available yet.</p>
                )}
              </div>
            </div>

            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <div>
                  <h2>Weekly Case Creation</h2>
                  <p>Cases created on each weekday</p>
                </div>
              </div>

              <div className="analytics-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient
                        id="activityGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#20B8A5"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#20B8A5"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E8EFED"
                    />
                    <XAxis dataKey="day" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="cases"
                      name="Cases Created"
                      stroke="#20B8A5"
                      strokeWidth={2}
                      fill="url(#activityGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <p className="analytics-demo-note">
            All figures are calculated from records belonging to your
            organization. Risk analysis and fraud-detection metrics are
            not available until those backend features are implemented.
          </p>
        </>
      )}
    </div>
  );
}

export default Analytics;
