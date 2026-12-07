const express = require("express")
const cors=require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRouter")
const userRoutes= require("./routes/userRouter")
const errorhandlemiddleware = require("./middleware/errorhandlemiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app=express()
app.use(cors())
app.use(express.json())

app.use(limiter) //up
app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes)
app.use(errorhandlemiddleware) //down - line by line execution

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})