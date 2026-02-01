const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
const cors = require("cors");


connectDB();
app.use(cors());

app.use(express.json());

const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const PORT = process.env.PORT || 5000;


app.use("/restaurants", restaurantRoutes);
app.use("/menu", menuRoutes);
app.use("/orders", orderRoutes);
app.use("/auth", authRoutes);



app.get("/", (req, res) => {
    res.send("Food Ecommerce Backend Running 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
