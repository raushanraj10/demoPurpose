const speakeasy =require("speakeasy")
const QRcode=require("qrcode")

const generate2FA=async(email)=>{
    const secret=speakeasy.generateSecret({name:`App($(email))`})
    const qr =await QRcode.toDataURL(secret.otpauth_url)
    return {secret:secret.base32,qr}
}

const verify2FA=(secret,token)=>{
    return speakeasy.totp.verify({
        secret,
        encoding:"base32",
        token,
        window:1
    })
}
module.exports={generate2FA,verify2FA}