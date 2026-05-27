require('dotenv').config();

const express = require("express");
const connectDB = require("./config/database");


const productRoute = require("./routes/productRoute");
const userRoute = require("./routes/userRoute");

const app = express();

app.use(express.json());

//
connectDB();

// Routes
app.use('/api', productRoutes);
app.use('/api', userRoute);

app.listen(process.env.PORT, ()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})