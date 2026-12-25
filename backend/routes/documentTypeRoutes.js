const express = require("express");
const router = express.Router();

const {
    createDocumentType,
    getDocumentTypes
} = require("../controllers/documentTypeController");

const { protect } = require("../middleware/authMiddleware");
const { protectOrganization } = require("../middleware/organizationMiddleware");

// All routes require authentication and organization access
router.use(protect, protectOrganization);

// Create document type
router.post("/", createDocumentType);

// Get all document types
router.get("/", getDocumentTypes);

module.exports = router;