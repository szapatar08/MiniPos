const express = require("express");
const cors = require("cors");

const app = express();

const cartRoutes = require("./routes/cartRoutes");

app.use(cors());
app.use(express.json());
app.use("/cart", cartRoutes);

app.listen(3000, () => {
    console.log("Mini POS running on http://localhost:3000");
});