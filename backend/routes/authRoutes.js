const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { register, login } = require("../controllers/authController");
const { protectOrganization } = require("../middleware/organizationMiddleware");

// Organization registration
router.post("/register", register);

// User login
router.post("/login", login);

// Get logged-in user profile
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
            organizationId: req.user.organizationId
        }
    });
});

// Get current organization
router.get("/organization", protect, protectOrganization, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Organization access granted!",
        organizationId: req.organizationId
    });
});

module.exports = router;