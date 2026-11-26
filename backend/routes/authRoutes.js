const express=require("express");
const router=express.Router();
const{registerUser,loginUser,getUsers} =require("../controller/authController");
const{protect}=require('../middleware/authmiddleware');
const{admin}=require('../middleware/adminmiddleware');


router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/users",protect , admin , getUsers);//protect is checking if the user is properly logged in or not

module.exports=router;