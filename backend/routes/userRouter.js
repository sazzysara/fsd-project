const express =require("express")
const router=express.Router();
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware");

const {getUsers, getUserById, updateuserprofile, getProfilePhoto, uploadProfilePhoto }=require("../controller/userController")

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getusersbyid",
    authmiddleware,
    getUserById
)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("admin"),updateuserprofile)
router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);
router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);
module.exports=router