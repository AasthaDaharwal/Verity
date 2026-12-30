
const mongoose = require("mongoose");

const invitationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        role: {
            type: String,
            enum: [
                "verification_officer",
                "reviewer"
            ],
            required: true
        },

        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        invitedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        tokenHash: {
            type: String,
            required: true,
            select: false
        },

        expiresAt: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["pending", "accepted", "expired", "revoked"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

// Prevent multiple pending invitations for the same
// email address within one organization.
invitationSchema.index(
    { organizationId: 1, email: 1 },
    {
        unique: true,
        partialFilterExpression: { status: "pending" }
    }
);

module.exports = mongoose.model("Invitation", invitationSchema);
