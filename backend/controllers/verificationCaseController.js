
const fs = require("fs");
const VerificationCase = require("../models/VerificationCase");
const Document = require("../models/Document");

// Generate unique case number
const generateCaseNumber = () => {
    return `VER-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
};

// Create verification case
const createCase = async (req, res) => {
    try {
        const {
            applicantName,
            applicantEmail,
            description
        } = req.body || {};

        if (!applicantName || !applicantName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Applicant name is required."
            });
        }

        const verificationCase = await VerificationCase.create({
            caseNumber: generateCaseNumber(),
            applicantName: applicantName.trim(),
            applicantEmail,
            description,
            organizationId: req.organizationId,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Verification case created successfully!",
            verificationCase
        });

    } catch (error) {
        console.error("Create case error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to create verification case."
        });
    }
};

// Get all cases for current organization
const getCases = async (req, res) => {
    try {
        const cases = await VerificationCase.find({
            organizationId: req.organizationId
        })
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: cases.length,
            cases
        });

    } catch (error) {
        console.error("Get cases error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch verification cases."
        });
    }
};

// Get one case by ID
const getCaseById = async (req, res) => {
    try {
        const verificationCase = await VerificationCase.findOne({
            _id: req.params.id,
            organizationId: req.organizationId
        }).populate("createdBy", "name email");

        if (!verificationCase) {
            return res.status(404).json({
                success: false,
                message: "Verification case not found."
            });
        }

        res.status(200).json({
            success: true,
            verificationCase
        });

    } catch (error) {
        console.error("Get case error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch verification case."
        });
    }
};

// Delete verification case and its associated documents
const deleteCase = async (req, res) => {
    try {
        const verificationCase = await VerificationCase.findOne({
            _id: req.params.id,
            organizationId: req.organizationId
        });

        if (!verificationCase) {
            return res.status(404).json({
                success: false,
                message: "Verification case not found."
            });
        }

        // Find documents belonging to this case and organization
        const documents = await Document.find({
            verificationCaseId: verificationCase._id,
            organizationId: req.organizationId
        });

        // Delete locally stored files
        for (const document of documents) {
            if (document.filePath && fs.existsSync(document.filePath)) {
                await fs.promises.unlink(document.filePath);
            }
        }

        // Delete document records
        await Document.deleteMany({
            verificationCaseId: verificationCase._id,
            organizationId: req.organizationId
        });

        // Delete verification case
        await VerificationCase.deleteOne({
            _id: verificationCase._id,
            organizationId: req.organizationId
        });

        res.status(200).json({
            success: true,
            message: "Verification case and associated documents deleted successfully."
        });

    } catch (error) {
        console.error("Delete case error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to delete verification case."
        });
    }
};

module.exports = {
    createCase,
    getCases,
    getCaseById,
    deleteCase
};
