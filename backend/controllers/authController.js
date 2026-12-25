const User = require("../models/User");
const Organization = require("../models/Organization");
const jwt = require("jsonwebtoken");

// Generate JWT
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// Register organization and its admin
const register = async (req, res) => {
    try {
        const { name, email, password, organizationName, industry } = req.body;

        // Check required fields
        if (!name || !email || !password || !organizationName || !industry) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters."
            });
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            role: "organization_admin"
        });

        // Create organization
        const organization = await Organization.create({
            name: organizationName,
            industry,
            owner: user._id
        });

        // Connect user to organization
        user.organizationId = organization._id;
        await user.save();

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: "Organization registered successfully!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId
            },
            organization: {
                id: organization._id,
                name: organization.name,
                industry: organization.industry
            }
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        res.status(500).json({
            success: false,
            message: "Registration failed. Please try again."
        });
    }
};


// Login existing user
const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password."
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is disabled."
            });
        }

        const organization = await Organization.findById(
            user.organizationId
        );

        if (!organization || organization.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your organization is unavailable."
            });
        }

        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId
            },
            organization: {
                id: organization._id,
                name: organization.name,
                industry: organization.industry
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
};

module.exports = { register , login};