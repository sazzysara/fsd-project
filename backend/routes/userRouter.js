const express =require("express")
const router=express.Router();
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const {getUsers, getUserById }=require("../controller/userController")

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getusersbyid",
    authmiddleware,
    getUserById
)
module.exports=router