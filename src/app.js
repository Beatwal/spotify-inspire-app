import express from "express"
import authRouther from "./routes/auth.route.js"
import cookieParser from "cookie-parser"
import musicroute from "./routes/music.route.js"
const app=express()


app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use("/api/auth",authRouther)
app.use("/api/music",musicroute)

export {app}