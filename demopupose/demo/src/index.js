const express=require("express")
const mongoose =require("mongoose")
const authRoutes =require("./Routes/auth")

const app=express()
app.use(express.json())
mongoose.connect(process.env.MONGO)
app.use("/api",authRoutes)
app.listen(5000,()=>{"Server Connected"})