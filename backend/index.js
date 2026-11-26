
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userroutes = require("./routes/authRoutes.js");

const app = express();

// Middlewares
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// Connect to MongoDB
connectDB();

// Default route
app.get("/", (req, res) => {
    res.send("shopora backend is working");
});

// Authentication routes
app.use("/api/auth", userroutes);
app.use('/api/products',require('./routes/productRoutes'));
app.use('/api/orders',require('./routes/orderRoutes'));
app.use('/api/payment',require('./routes/paymentRoutes'));
app.use('/api/analytics',require('./routes/analyticsRoutes'));

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
