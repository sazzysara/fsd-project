const express =require("express")
const router=express.Router();
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const {getUsers, getUserById, updateuserprofile }=require("../controller/userController")

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getusersbyid",
    authmiddleware,
    getUserById
)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("admin",updateuserprofile))
router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);
module.exports=router