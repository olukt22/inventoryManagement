require('dotenv').config();

const express = require("express");
const connectDB = require("./config/database")

const productRoutes = require("./routes/productRoutes")

const app = express()

app.use(express.json());

//
connectDB();

// Routes
app.use('/api', productRoutes);

app.listen(process.env.PORT)