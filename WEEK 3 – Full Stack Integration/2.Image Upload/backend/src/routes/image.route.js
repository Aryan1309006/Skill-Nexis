const express=require("express")
const uplode = require("../middleware/imageUplode")
const {makeImage,showallImage}=require("../controller/imageController")
const router=express.Router()

router.post("/uplode",uplode.single("image"),makeImage)
router.get("/uplode",showallImage)
module.exports=router
