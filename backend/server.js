const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// ROUTES
app.use("/auth", require("./routes/auth"));
app.use("/investments", require("./routes/investments"));
app.use("/portfolio", require("./routes/portfolio"));


app.listen(8081, () => {
    console.log("Express server running on port 8081");
});

const updateLivePrices = require("./Utils/livePriceUpdater");

// Update prices every 5 minutes
setInterval(updateLivePrices, 5 * 60 * 1000);
