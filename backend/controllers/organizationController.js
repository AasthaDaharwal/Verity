
const Organization = require("../models/Organization");

// Get organization settings
const getOrganizationSettings = async (req, res) => {
    try {
        const organization = await Organization.findById(
            req.organizationId
        ).populate("owner", "name email");

        if (!organization) {
            return res.status(404).json({
                success: false,
                message: "Organization not found."
            });
        }

        res.status(200).json({
            success: true,
            organization
        });

    } catch (error) {
        console.error("Get organization settings error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch organization settings."
        });
    }
};

// Update organization settings
const updateOrganizationSettings = async (req, res) => {
    try {
        const { name, industry } = req.body;

        const allowedIndustries = [
            "education",
            "hr",
            "recruitment",
            "business",
            "other"
        ];

        if (!name || !name.trim() || !industry) {
            return res.status(400).json({
                success: false,
                message: "Organization name and industry are required."
            });
        }

        if (!allowedIndustries.includes(industry)) {
            return res.status(400).json({
                success: false,
                message: "Invalid organization industry."
            });
        }

        const organization = await Organization.findByIdAndUpdate(
            req.organizationId,
            {
                name: name.trim(),
                industry
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("owner", "name email");

        if (!organization) {
            return res.status(404).json({
                success: false,
                message: "Organization not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Organization settings updated successfully.",
            organization
        });

    } catch (error) {
        console.error("Update organization settings error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update organization settings."
        });
    }
};

module.exports = {
    getOrganizationSettings,
    updateOrganizationSettings
};
