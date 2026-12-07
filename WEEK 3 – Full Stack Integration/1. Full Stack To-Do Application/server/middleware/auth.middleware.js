const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const [scheme, token] = authHeader ? authHeader.split(/\s+/) : [];

    if (scheme !== "Bearer" || !token) {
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
            const message = err.name === "TokenExpiredError"
                ? "Your session has expired. Please sign in again."
                : "The provided token is invalid.";
            return res.status(401).json({
                success: false,
                message
            });
        }
        if (!user || typeof user !== "object" || !user.id) {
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