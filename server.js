import dotenv from "dotenv"
dotenv.config()
import { app } from "./src/app.js";
import { dbConnection } from "./src/db/db.js";
const port=process.env.PORT||4000

dbConnection()
.then(()=>{
    app.listen(port,()=>{
        console.log("your app is listen on port",port)
    })
})
.catch((err)=>{
    console.error("Something went wrong while trying to connect to database")
})