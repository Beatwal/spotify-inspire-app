import { userModel } from "../models/user.model.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
const userRegister=async(req,res)=>{
   const  {username,email,password,role="user"}=req.body
  const isUserAlreadyExits= await userModel.findOne({
   $or:[
    {username},
    {email}
   ]
  })
  if(isUserAlreadyExits){
    return res.status(409).json({message:"user already exist"})
  }
  const hashpassword= await bcrypt.hash(password,10)
  const user=await userModel.create({username,email,password:hashpassword,role})
  const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRECT)
  res.cookie("token",token)
  return res.status(201).json({message:"user register successfully!",user:{id:user._id,username:user.username,email:user.email,role:user.role}})

}
const userLogin=async(req,res)=>{
  const{username,email,password}=req.body
  const User=await userModel.findOne({
    $or:[
      {username:username},
      {email:email}
    ]
  })
  if(!User){
    return res.status(401).json({message:"Invalid credentails"})
  }
  const passwordCheck=await bcrypt.compare(password,User.password)
  if(!passwordCheck){
    return res.status(401).json({
      message:"Invalid credentails"
    })
  }
  const token=jwt.sign({id:User._id,role:User.role},process.env.JWT_SECRECT)
  res.cookie("token",token)
  return res.status(200)
  .json({message:"User login successfully!",user:{id:User._id,username:User.username,email:User.email,role:User.role}})
}
const loggout=async (req,res)=>{
 res.clearCookie("token")
 res.status(200).json({message:"successfully loggout user"})
}


export{userRegister,userLogin,loggout}