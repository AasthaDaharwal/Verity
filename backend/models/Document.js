const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
    {
        originalName: {
            type: String,
            required: true
        },

        fileName: {
            type: String,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        mimeType: {
            type: String,
            required: true,
            enum: [
                "application/pdf",
                "image/jpeg",
                "image/png"
            ]
        },

        fileSize: {
            type: Number,
            required: true
        },

        sha256: {
            type: String,
            required: true
        },

        verificationCaseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "VerificationCase",
            required: true
        },

        documentTypeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DocumentType",
            required: true
        },

        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        processingStatus: {
            type: String,
            enum: [
                "pending",
                "processing",
                "completed",
                "failed"
            ],
            default: "pending"
        },

        fraudAnalysis: {
            status: {
                type: String,
                enum: ["pending", "processing", "completed", "failed"],
                default: "pending"
            },

            analyzedAt: {
                type: Date,
                default: null
            },

            integrityAnalysis: {
                type: mongoose.Schema.Types.Mixed,
                default: null
            },

            duplicateAnalysis: {
                type: mongoose.Schema.Types.Mixed,
                default: null
            },

            perceptualAnalysis: {
                type: mongoose.Schema.Types.Mixed,
                default: null
            },

            noiseAnalysis: {
                type: mongoose.Schema.Types.Mixed,
                default: null
            },

            findings: {
                type: [mongoose.Schema.Types.Mixed],
                default: []
            },

            reviewRequired: {
                type: Boolean,
                default: false
            },

            error: {
                type: String,
                default: null
            }
        }

    },
    {
        timestamps: true
    }
);

documentSchema.index({
    organizationId: 1,
    verificationCaseId: 1
});

documentSchema.index({
    organizationId: 1,
    sha256: 1
});

module.exports = mongoose.model("Document", documentSchema);
