const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/authmiddleware");

const router = express.Router();

/**
 * GET PORTFOLIO SUMMARY
 * GET /portfolio
 */
router.get("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await db.query(`
            SELECT
                i.stock,
                i.quantity,
                i.price AS buy_price,
                s.current_price
            FROM investments i
            JOIN stocks s ON i.stock = s.symbol
            WHERE i.user_id = $1
        `, [userId]);

        let totalInvested = 0;
        let totalCurrent = 0;

        const portfolio = result.rows.map(item => {
            const invested = item.quantity * item.buy_price;
            const current = item.quantity * item.current_price;
            const profitLoss = current - invested;

            totalInvested += invested;
            totalCurrent += current;

            return {
                stock: item.stock,
                quantity: item.quantity,
                buyPrice: item.buy_price,
                currentPrice: item.current_price,
                invested,
                current,
                profitLoss
            };
        });

        res.json({
            totalInvested,
            totalCurrent,
            totalProfitLoss: totalCurrent - totalInvested,
            portfolio
        });

    } catch (error) {
        console.error("PORTFOLIO ERROR:", error.message);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
