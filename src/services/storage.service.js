import ImageKit from '@imagekit/nodejs';
import dotenv from "dotenv"
dotenv.config()


    const client = new ImageKit({
    
      privateKey: process.env.IMAGEKIT_SECRECT
    });
const uploadtocloud=async(file)=>{
    const response = await client.files.upload({
      file,
      fileName:"music"+Date.now(),
      folder:"/SPOTIFY/music"
    });
  return response
}
export {uploadtocloud}
