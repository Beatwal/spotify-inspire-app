import { Router } from "express";
import { createmusic ,creatAlbum,  getMusics, getAlbums,getAlbum} from "../controllers/music.controller.js";
import multer from "multer";
import { AuthMiddleware } from "../middlewares/auth.middleware.js";

const router=Router()
const storage = multer.memoryStorage()
const upload = multer({ storage: storage })
router.post("/create_music",AuthMiddleware,upload.single('music'),createmusic)
router.post("/create_album",AuthMiddleware,creatAlbum)
router.get("/",AuthMiddleware,getMusics)
router.get("/album",AuthMiddleware,getAlbums)
router.get("/album/:album",AuthMiddleware,getAlbum)
export default router