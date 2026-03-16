import mongoose from "mongoose";
const musicSchema=new mongoose.Schema({
    uri:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
})
const MusicModel=mongoose.model("music",musicSchema)
export {MusicModel}