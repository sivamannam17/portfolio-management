const axios = require("axios");

const API_KEY = "MY9BRMX7SC1G66QL";

async function getLivePrice(symbol) {
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}.BSE&apikey=${API_KEY}`;

    const response = await axios.get(url);

    const price =
        response.data["Global Quote"]?.["05. price"];

    return price ? parseFloat(price) : null;
}

module.exports = getLivePrice;
