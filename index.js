const express = require('express');
const cors = require("cors");
const connectDB=require('./config/db');
const userRoutes = require('./routes/userRoutes')

const app = express();
app.use(cors());
app.use(express.json());

// here connect DB
connectDB();
// Routes
app.use("/api/users", userRoutes);
app.listen(5000, ()=>{
    console.log("Server is running on the port 5000");
})