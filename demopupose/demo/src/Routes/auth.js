const express =require("express")
const User =require("../models/User")
const {generate2FA,verify2FA}=require("../Utils/twoFA")

const router=express.Router()
router.post("/2fa/setup",async (req,res)=>{
    const {userId}=req.body
    const user =await User.findById(userId)
    const {secret ,qr}=await generate2FA(user.email)
    user.twoFA.secret=secret
    await user.save()
    res.json({qr})
})

router.post("/2fa/verify",async (req,res)=>{
    const {userId,token}=req.body
    const user =await User.findById(userId)
    const valid =verify2FA(user.twoFA.secret,token)
    if(!valid) return res.status(401).json({msg:"invalid OTP"})
        user.twoFA.enabled=true
    await user.save()
    res.json({msg:"2FA enabled"})
})

module.export =router