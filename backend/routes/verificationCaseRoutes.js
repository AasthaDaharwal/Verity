const express = require("express");
const router = express.Router();

const {
    createCase,
    getCases,
    getCaseById
} = require("../controllers/verificationCaseController");

const { protect } = require("../middleware/authMiddleware");
const { protectOrganization } = require("../middleware/organizationMiddleware");

// Protect all verification case routes
router.use(protect, protectOrganization);

// Create a new verification case
router.post("/", createCase);

// Get all verification cases
router.get("/", getCases);

// Get a single verification case
router.get("/:id", getCaseById);

module.exports = router;