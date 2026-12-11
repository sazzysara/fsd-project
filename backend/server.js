const express = require("express")
const cors=require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRouter")
const taskRouter = require("./routes/taskRouter");
const userRoutes= require("./routes/userRouter")
const projectRouter=require("./routes/projectRouter")
const errorhandlemiddleware = require("./middleware/errorhandlemiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const teamRouter = require("./routes/teamRouter");
const app=express()

const allowedorigins = [
    "http://localhost:5173",
    "https://fsd-project-two-eta.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }
        if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeader: ["Content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())


app.use(limiter) //up
app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes)
app.use("/api/projects", projectRouter);
app.use("/api/teams", teamRouter);
app.use("/api/tasks", taskRouter);
app.use(errorhandlemiddleware) //down - line by line execution

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})