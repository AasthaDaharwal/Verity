
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { protectOrganization } = require("../middleware/organizationMiddleware");
const { requireOrganizationAdmin } = require("../middleware/roleMiddleware");

const {
    getOrganizationSettings,
    updateOrganizationSettings
} = require("../controllers/organizationController");

router.use(protect, protectOrganization);

// Fetch organization settings
router.get("/", getOrganizationSettings);

// Update organization settings (admin only)
router.put("/", requireOrganizationAdmin, updateOrganizationSettings);

module.exports = router;
