import { Router } from "express";
import { loggout, userLogin, userRegister } from "../controllers/auth.controller.js";
const router=Router()

router.post("/register",userRegister)
router.post("/login",userLogin)
router.post("/loggout",loggout)

export default router