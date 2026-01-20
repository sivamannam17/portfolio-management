const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/authmiddleware");

const router = express.Router();

/**
 * ADD INVESTMENT (PROTECTED)
 * POST /investments
 */
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { stock, quantity, price } = req.body;
        const userId = req.user.id;

        await db.query(
            "INSERT INTO investments (user_id, stock, quantity, price) VALUES ($1,$2,$3,$4)",
            [userId, stock, quantity, price]
        );

        res.json({ message: "Investment added successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

/**
 * GET USER INVESTMENTS (PROTECTED)
 * GET /investments
 */
router.get("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await db.query(
            "SELECT * FROM investments WHERE user_id = $1",
            [userId]
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
