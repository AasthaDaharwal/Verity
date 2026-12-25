const protectOrganization = (req, res, next) => {
    if (!req.user || !req.user.organizationId) {
        return res.status(403).json({
            success: false,
            message: "Organization access denied."
        });
    }

    req.organizationId = req.user.organizationId;

    next();
};

module.exports = { protectOrganization };