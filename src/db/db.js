import mongoose from "mongoose";
const dbConnection=async()=>{
    
 try {
    mongoose.connect(process.env.MOGODB_URI)
    console.log("database connect successfully!")
 } catch (error) {
    console.error("Something went wrong while trying to connect to database")
    process.exit(1)
    
 }
}
export  {dbConnection}