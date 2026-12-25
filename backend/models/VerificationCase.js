const mongoose = require("mongoose");

const verificationCaseSchema = new mongoose.Schema(
    {
        caseNumber: {
            type: String,
            required: true,
            unique: true
        },

        applicantName: {
            type: String,
            required: true,
            trim: true
        },

        applicantEmail: {
            type: String,
            lowercase: true,
            trim: true
        },

        description: {
            type: String,
            trim: true
        },

        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: [
                "pending",
                "processing",
                "under_review",
                "approved",
                "rejected"
            ],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

verificationCaseSchema.index({
    organizationId: 1,
    createdAt: -1
});

module.exports = mongoose.model(
    "VerificationCase",
    verificationCaseSchema
);