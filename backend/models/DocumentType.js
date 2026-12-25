const mongoose = require("mongoose");

const documentTypeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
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

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

documentTypeSchema.index({ organizationId: 1, name: 1 });

module.exports = mongoose.model("DocumentType", documentTypeSchema);