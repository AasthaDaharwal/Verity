
const crypto = require("crypto");

const User = require("../models/User");
const Invitation = require("../models/Invitation");
const Organization = require("../models/Organization");
const { sendInvitationEmail } = require("../services/emailService");

// Get all members of the logged-in user's organization
const getTeamMembers = async (req, res) => {
    try {
        const members = await User.find({
            organizationId: req.organizationId
        })
            .select("name email role isActive createdAt")
            .sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            count: members.length,
            members
        });

    } catch (error) {
        console.error("Get team members error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch team members."
        });
    }
};

// Invite a new team member
const inviteTeamMember = async (req, res) => {
    try {
        const { name, email, role } = req.body || {};

        if (!name?.trim() || !email?.trim() || !role) {
            return res.status(400).json({
                success: false,
                message: "Name, email and role are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!["verification_officer", "reviewer"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid team member role."
            });
        }

        const organization = await Organization.findById(
            req.organizationId
        );

        if (!organization || organization.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Organization is unavailable."
            });
        }

        // Check whether this email already belongs to a user
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // Check for an existing pending invitation
        const existingInvitation = await Invitation.findOne({
            email: normalizedEmail,
            organizationId: req.organizationId,
            status: "pending",
            expiresAt: { $gt: new Date() }
        });

        if (existingInvitation) {
            return res.status(409).json({
                success: false,
                message: "A pending invitation already exists for this email."
            });
        }

        // Generate a secure invitation token
        const rawToken = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(rawToken)
            .digest("hex");

        const invitation = await Invitation.create({
            name: name.trim(),
            email: normalizedEmail,
            role,
            organizationId: req.organizationId,
            invitedBy: req.user._id,
            tokenHash,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
        });

        const frontendUrl = (
            process.env.FRONTEND_URL || "http://localhost:5173"
        ).replace(/\/+$/, "");

        const inviteUrl =
            `${frontendUrl}/accept-invitation?token=${rawToken}`;

        try {
            const emailResult = await sendInvitationEmail({
                name: invitation.name,
                email: invitation.email,
                role: invitation.role,
                organizationName: organization.name,
                inviteUrl
            });

            res.status(201).json({
                success: true,
                message: "Invitation created successfully.",
                invitation: {
                    id: invitation._id,
                    name: invitation.name,
                    email: invitation.email,
                    role: invitation.role,
                    status: invitation.status,
                    expiresAt: invitation.expiresAt
                },
                previewUrl: emailResult.previewUrl
            });

        } catch (emailError) {
            // Do not leave an invitation that was never emailed
            await Invitation.findByIdAndDelete(invitation._id);

            throw emailError;
        }

    } catch (error) {
        console.error("Invite team member error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A pending invitation already exists."
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to send team invitation."
        });
    }
};

module.exports = {
    getTeamMembers,
    inviteTeamMember
};
