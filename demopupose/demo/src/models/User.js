const mongoose =require("mongoose");
const UserSchema =new mongoose.Schema({
    email:
    {type:String},
    password:{type:String},
    twoFA:{
        enabled:{type :Boolean,default:false},
        secret:{type:String,}
    }

});
module.exports=mongoose.model("User",UserSchema)