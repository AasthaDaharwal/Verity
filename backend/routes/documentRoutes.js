const express = require("express");
const router = express.Router();

const {
    uploadDocument,
    getDocuments,
    getDocumentsByCase
} = require("../controllers/documentController");

const { protect } = require("../middleware/authMiddleware");
const { protectOrganization } = require("../middleware/organizationMiddleware");

const upload = require("../config/upload");

// Protect all document routes
router.use(protect, protectOrganization);

// Get all documents
router.get("/", getDocuments);

// Get documents belonging to one case
router.get("/case/:caseId", getDocumentsByCase);

// Upload a document
router.post("/upload", upload.single("document"), uploadDocument);

module.exports = router;