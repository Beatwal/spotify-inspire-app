import jwt from "jsonwebtoken"
const AuthMiddleware=async (req,res,next)=>{
    const token=req.cookies.token
  
  if(!token){
    return res.status(401).json({message:"unauthorized user no token exists"})
  }
   try {
const decode=jwt.verify(token,process.env.JWT_SECRECT)
req.user=decode
if(decode.role!=="artist"){
        return res.status(403).json({message:"You don't have access to create album"})
     }
next()
     }
     
  catch (error) {
    return res.status(401).json({message:"unauthorized user no token match "})
  }
}
const AthMiddleUser=(req,res,next)=>{
    const token=req.cookies.token
  
  if(!token){
    return res.status(401).json({message:"unauthorized user no token exists"})
  }
   try {
const decode=jwt.verify(token,process.env.JWT_SECRECT)
if(decode.role!=="user"||decode.role=="artist"){
    return res.status(403).json({message:"you don't have access"})
}
req.user=decode

  
next()
     }
     
  catch (error) {
    return res.status(401).json({message:"unauthorized user no token match "})
  }
}
export {AuthMiddleware}