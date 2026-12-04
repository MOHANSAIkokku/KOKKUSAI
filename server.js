const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const port = Number(process.env.PORT) || 5000;

if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in backend/.env");
}


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Mini E-Commerce API is running"
    });
});


// MongoDB connection
mongoose
    .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000
    })
    .then(() => {

        console.log("MongoDB connected");

        app.listen(port, () => {
            console.log(
                `Server running at http://localhost:${port}`
            );
        });

    })
    .catch((error) => {

        console.error("MongoDB connection failed:");
        console.error(error.message);
        process.exitCode = 1;

    });