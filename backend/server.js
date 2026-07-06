const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



const dotenv = require("dotenv");
dotenv.config();


 //Connect with MONGODB 
const connectDB = require("./config/db");
connectDB();



//Routes
const userRoute = require("./routes/userRoute");
const adminRoute = require("./routes/adminRoutes");
const productRoute = require("./routes/productRoutes");
const addressRoute = require('./routes/addressRoute');
const orderRoute = require("./routes/orderRoute");
const cartRoute = require('./routes/cartRoutes');
const ratingRoute = require('./routes/ratingRoute');
const wishlistRoute = require("./routes/wishlistRoute");
const verifyTokenRoute = require("./routes/verifyTokenRoute");


//apis
app.use("/users",userRoute);
app.use("/admin",adminRoute);
app.use("/product",productRoute);
app.use("/address",addressRoute);
app.use("/order",orderRoute);
app.use("/cart",cartRoute);
app.use("/rating",ratingRoute);
app.use("/wishlist",wishlistRoute);
app.use("/verify",verifyTokenRoute)



// ── 404 handler ───────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// ── Global error handler ──────────────────────────────────────
app.use((err, req, res, next) => {
    console.error(err.stack);
    if (err.name === 'ValidationError') {
        return res.status(400).json({ message: err.message });
    }
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(400).json({ message: `${field} already exists` });
    }
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ message: 'Invalid token' });
    }
    res.status(err.statusCode || 500).json({ message: err.message || 'Internal server error' });
});




app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})











// {
// name: "AbhayS"
// email: "abhays@gmail.com"
// password:12345
// phone:"3857320879"
// role: "admin"
// }


// {
// name: "AyushD"
// email: "AyushD@gmail.con"
// password:12345
// phone:"3857320879"
// role: "user"
// }