const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const parts = authHeader ? authHeader.split(/\s+/) : [];
    const scheme = parts[0];
    const token = parts[1];

    if (scheme !== "Bearer" || !token || parts.length !== 2) {
        return res.status(401).json({
            success: false,
            message: "Authentication is required. Provide a valid Bearer token."
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured.");
        return res.status(500).json({
            success: false,
            message: "Authentication is temporarily unavailable."
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({
                success: false,
                message: "The provided token is invalid or has expired."
            });
        }
        if (!user || typeof user !== "object" || typeof user.id !== "string" || !/^[a-fA-F0-9]{24}$/.test(user.id)) {
            return res.status(401).json({
                success: false,
                message: "The provided token is invalid."
            });
        }
        req.user = user;
        next();
    });
};

module.exports = { authenticateToken };