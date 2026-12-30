
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { protectOrganization } = require("../middleware/organizationMiddleware");
const { requireOrganizationAdmin } = require("../middleware/roleMiddleware");

const {
    getTeamMembers,
    inviteTeamMember
} = require("../controllers/teamController");

// All team routes require authentication and organization membership
router.use(protect, protectOrganization);

// View organization team
router.get("/", getTeamMembers);

// Invite a new team member (admin only)
router.post(
    "/invite",
    requireOrganizationAdmin,
    inviteTeamMember
);

module.exports = router;
