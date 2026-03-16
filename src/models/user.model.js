import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    username:{type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true

    },
    password:{
        type:String,
        required:true,

    },
    role:{
        type:String,
        enum:["artist","user"],
        default:"user"
    }
    
})
const userModel= mongoose.model("user",userSchema)
export {userModel}