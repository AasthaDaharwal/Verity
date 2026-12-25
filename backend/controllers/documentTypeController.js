const DocumentType = require("../models/DocumentType");

// Create document type
const createDocumentType = async (req, res) => {
    try {
        const { name, description } = req.body || {};

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Document type name is required."
            });
        }

        const documentType = await DocumentType.create({
            name: name.trim(),
            description,
            organizationId: req.organizationId
        });

        res.status(201).json({
            success: true,
            message: "Document type created successfully!",
            documentType
        });

    } catch (error) {
        console.error("Create document type error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to create document type."
        });
    }
};

// Get all document types for current organization
const getDocumentTypes = async (req, res) => {
    try {
        const documentTypes = await DocumentType.find({
            organizationId: req.organizationId,
            isActive: true
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: documentTypes.length,
            documentTypes
        });

    } catch (error) {
        console.error("Get document types error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch document types."
        });
    }
};

module.exports = {
    createDocumentType,
    getDocumentTypes
};