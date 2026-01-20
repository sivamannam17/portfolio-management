const db = require("../db");
const getLivePrice = require("../services/StockService");

async function updateLivePrices() {
    const stocks = await db.query("SELECT symbol FROM stocks");

    for (let s of stocks.rows) {
        const price = await getLivePrice(s.symbol);
        if (price) {
            await db.query(
                "UPDATE stocks SET current_price = $1 WHERE symbol = $2",
                [price, s.symbol]
            );
        }
    }
}

module.exports = updateLivePrices;