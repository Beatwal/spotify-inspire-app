import { MusicModel } from "../models/music.model.js";

import { uploadtocloud } from "../services/storage.service.js";
import { AlbumModel } from "../models/album.model.js";
const createmusic=async(req,res)=>{
    const decode=req.user
  
    
     const title=req.body.title
     const uri=req.file
     const result=await uploadtocloud(uri.buffer.toString("base64"))
   
     const music=await MusicModel.create({uri:result.url,title:title,artist:decode.id})
     return res.status(201).json({message:"music created successfully!",music:{
       id:music._id,
       uri:music.uri,
       title:music.title,
       artist:music.artist
     }})
  
  

}
const creatAlbum=async(req,res)=>{
const decode= req.user
  
    
     const {title,musics}=req.body


   
     const album=await AlbumModel.create({title:title,musics:musics,artist:decode.id})
     return res.status(201).json({message:"music created successfully!",album:{
       id:album._id,
       title:album.title,
       uri:album.musics,
       artist:album.artist
     }})
  
     
 
  
}
const getMusics=async(req,res)=>{
 const data=await MusicModel.find().limit(2)
.populate("artist","username email role")
 res.status(200)
 .json({message:"Data fetch seccessfully!",data})
}
const getAlbums=async(req,res)=>{
  const data=await AlbumModel.find().select("title artist").populate("artist","-password")
  res.status(200).json({message:"fetch album seccessfully",data})
}
const getAlbum=async(req,res)=>{
  const album=req.params.album
  console.log(album)
  const data=await AlbumModel.findById(album).populate("artist","-password")
  res.status(200).json({message:"fetch album seccessfully",data})
}


export {createmusic,creatAlbum,getMusics,getAlbums,getAlbum}