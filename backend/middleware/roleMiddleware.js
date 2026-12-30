
const requireOrganizationAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== "organization_admin") {
        return res.status(403).json({
            success: false,
            message: "Only organization administrators can manage team members."
        });
    }

    next();
};

module.exports = { requireOrganizationAdmin };
