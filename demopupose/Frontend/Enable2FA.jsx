import { useState } from "react";
import axios from "axios"
export default function Enable2FA(){
    const [qr,setQr]=useState("")
        const [otp,setOtp]=useState("")

        const setup2FA=async()=>{
            const res=await axios.post("/api/2fa/setup",{userId:"USER_ID"})
            setQr(res.data.qr)
        }
        const verify2FA=async()=>{
            await axios.post("/api/2fa/verify",{userId:"USER_ID",token:otp})
        }

        return (
            <>
                <button onClick={setup2FA}>Enabled 2FA</button>
                {qr && <img src={qr}  alt= "QR CODE"/>}
                <input onChange={e=>setOtp(e.target.value)}/>
                <button onClick={verify2FA}>Verify</button>
            </>
        )
}