const jwt = require("jsonwebtoken");

const SECRET = "experian_secret_key";

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers["authorization"];

    // No token
    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    // Format: Bearer TOKEN
    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded; // store user info
        next(); // allow request
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = authMiddleware;
