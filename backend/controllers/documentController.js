const fs = require("fs");
const crypto = require("crypto");

const Document = require("../models/Document");
const VerificationCase = require("../models/VerificationCase");
const DocumentType = require("../models/DocumentType");

// Upload document
const uploadDocument = async (req, res) => {
    try {
        const { verificationCaseId, documentTypeId } = req.body || {};

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a document."
            });
        }

        if (!verificationCaseId || !documentTypeId) {
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "Verification case and document type are required."
            });
        }

        // Verify case belongs to logged-in organization
        const verificationCase = await VerificationCase.findOne({
            _id: verificationCaseId,
            organizationId: req.organizationId
        });

        if (!verificationCase) {
            fs.unlinkSync(req.file.path);

            return res.status(404).json({
                success: false,
                message: "Verification case not found."
            });
        }

        // Verify document type belongs to organization
        const documentType = await DocumentType.findOne({
            _id: documentTypeId,
            organizationId: req.organizationId,
            isActive: true
        });

        if (!documentType) {
            fs.unlinkSync(req.file.path);

            return res.status(404).json({
                success: false,
                message: "Document type not found."
            });
        }

        // Calculate SHA-256 hash
        const fileBuffer = fs.readFileSync(req.file.path);

        const sha256 = crypto
            .createHash("sha256")
            .update(fileBuffer)
            .digest("hex");

        // Check exact duplicate within organization
        const existingDocument = await Document.findOne({
            organizationId: req.organizationId,
            sha256
        });

        if (existingDocument) {
            fs.unlinkSync(req.file.path);

            return res.status(409).json({
                success: false,
                message: "This document already exists in your organization."
            });
        }

        // Save document details
        const document = await Document.create({
            originalName: req.file.originalname,
            fileName: req.file.filename,
            filePath: req.file.path,
            mimeType: req.file.mimetype,
            fileSize: req.file.size,
            sha256,
            verificationCaseId,
            documentTypeId,
            organizationId: req.organizationId,
            uploadedBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Document uploaded successfully!",
            document
        });

    } catch (error) {
        console.error("Document upload error:", error.message);

        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        res.status(500).json({
            success: false,
            message: "Document upload failed."
        });
    }
};

// Get all documents for current organization
const getDocuments = async (req, res) => {
    try {
        const documents = await Document.find({
            organizationId: req.organizationId
        })
            .populate("verificationCaseId", "caseNumber applicantName")
            .populate("documentTypeId", "name")
            .populate("uploadedBy", "name email")
            .sort({ createdAt: -1 })
            .select("-filePath");

        res.status(200).json({
            success: true,
            count: documents.length,
            documents
        });

    } catch (error) {
        console.error("Get documents error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch documents."
        });
    }
};

// Get documents for a particular verification case
const getDocumentsByCase = async (req, res) => {
    try {
        const documents = await Document.find({
            verificationCaseId: req.params.caseId,
            organizationId: req.organizationId
        })
            .populate("documentTypeId", "name")
            .populate("uploadedBy", "name email")
            .sort({ createdAt: -1 })
            .select("-filePath");

        res.status(200).json({
            success: true,
            count: documents.length,
            documents
        });

    } catch (error) {
        console.error("Get case documents error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch case documents."
        });
    }
};

module.exports = {
    uploadDocument,
    getDocuments,
    getDocumentsByCase
};