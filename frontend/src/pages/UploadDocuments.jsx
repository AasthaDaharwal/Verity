
import { useEffect, useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import apiRequest from "../api";
import "./UploadDocuments.css";

function UploadDocuments() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const [cases, setCases] = useState([]);
  const [documentTypes, setDocumentTypes] = useState([]);

  const [selectedCase, setSelectedCase] = useState("");
  const [selectedDocumentType, setSelectedDocumentType] = useState("");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png",
  ];

  useEffect(() => {
    const fetchUploadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [caseResponse, typeResponse] = await Promise.all([
          apiRequest("/verification-cases"),
          apiRequest("/document-types"),
        ]);

        setCases(caseResponse.cases || []);
        setDocumentTypes(typeResponse.documentTypes || []);
      } catch (err) {
        setError(err.message || "Failed to load upload information.");
      } finally {
        setLoading(false);
      }
    };

    fetchUploadData();
  }, []);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    setError("");
    setSuccess("");

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only PDF, JPG and PNG files are allowed.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must not exceed 10 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !selectedCase || !selectedDocumentType) {
      setError("Please select a file, verification case and document type.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append("document", file);
      formData.append("verificationCaseId", selectedCase);
      formData.append("documentTypeId", selectedDocumentType);

      const response = await apiRequest("/documents/upload", {
        method: "POST",
        body: formData,
      });

      setSuccess(response.message || "Document uploaded successfully.");

      setFile(null);
      setSelectedCase("");
      setSelectedDocumentType("");

      const fileInput = document.getElementById("document-input");
      if (fileInput) fileInput.value = "";

    } catch (err) {
      setError(err.message || "Document upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="page-heading">
        <div>
          <p className="welcome-label">DOCUMENT MANAGEMENT</p>
          <h1>Upload Documents</h1>
          <p className="page-description">
            Upload documents for verification and fraud analysis.
          </p>
        </div>
      </div>

      <div className="upload-main-grid">
        <section className="upload-panel">
          <div className="upload-panel-heading">
            <h3>Upload a Document</h3>
            <p>Select a file and associate it with a verification case.</p>
          </div>

          <div
            className={`drop-zone ${dragging ? "dragging" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() =>
              document.getElementById("document-input").click()
            }
          >
            <input
              id="document-input"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              hidden
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {file ? (
              <div className="selected-file">
                <div className="selected-file-icon">
                  <FileText size={28} />
                </div>

                <div className="selected-file-info">
                  <strong>{file.name}</strong>
                  <span>
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>

                <button
                  type="button"
                  className="remove-file-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    document.getElementById("document-input").value = "";
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <>
                <div className="upload-cloud-icon">
                  <UploadCloud size={32} />
                </div>

                <h3>Drag and drop your document here</h3>

                <p>
                  or <span>browse files</span> from your computer
                </p>

                <div className="file-format-info">
                  PDF, JPG or PNG · Maximum file size: 10 MB
                </div>
              </>
            )}
          </div>

          <div className="upload-form">
            <div className="upload-field">
              <label>Verification Case</label>

              <select
                value={selectedCase}
                onChange={(e) => setSelectedCase(e.target.value)}
                disabled={loading}
              >
                <option value="">
                  {loading ? "Loading cases..." : "Select a verification case"}
                </option>

                {cases.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.caseNumber} — {item.applicantName}
                  </option>
                ))}
              </select>
            </div>

            <div className="upload-field">
              <label>Document Type</label>

              <select
                value={selectedDocumentType}
                onChange={(e) => setSelectedDocumentType(e.target.value)}
                disabled={loading}
              >
                <option value="">
                  {loading ? "Loading document types..." : "Select document type"}
                </option>

                {documentTypes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="upload-submit-button"
              disabled={
                !file ||
                !selectedCase ||
                !selectedDocumentType ||
                uploading ||
                loading
              }
              onClick={handleUpload}
            >
              <UploadCloud size={18} />
              {uploading ? "Uploading..." : "Upload Document"}
            </button>

            {error && (
              <p className="upload-error-message">
                <AlertCircle size={16} />
                {error}
              </p>
            )}

            {success && (
              <p className="upload-success-message">
                <CheckCircle2 size={16} />
                {success}
              </p>
            )}

            {!loading && cases.length === 0 && (
              <p className="upload-demo-note">
                <AlertCircle size={14} />
                No verification cases found. Create a case first.
              </p>
            )}

            {!loading && documentTypes.length === 0 && (
              <p className="upload-demo-note">
                <AlertCircle size={14} />
                No document types found. Add document types first.
              </p>
            )}
          </div>
        </section>

        <aside className="upload-info-panel">
          <div className="security-card">
            <div className="security-icon">
              <ShieldCheck size={24} />
            </div>

            <h3>Secure Document Handling</h3>

            <p>
              Documents are associated with your organization
              and verification cases.
            </p>
          </div>

          <div className="supported-card">
            <h3>Supported Documents</h3>

            {[
              "Academic Marksheets",
              "Degree Certificates",
              "Resumes and CVs",
              "Experience Letters",
              "Business Invoices",
            ].map((item) => (
              <div className="supported-item" key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="upload-tip-card">
            <h3>For better analysis</h3>
            <p>
              Upload clear, readable documents. Avoid blurry,
              cropped or heavily compressed images.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default UploadDocuments;
