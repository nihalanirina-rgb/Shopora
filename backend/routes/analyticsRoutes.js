const express = require("express");
const{protect}=require("../middleware/authmiddleware");
const{admin}=require("../middleware/adminmiddleware");
const{getAdminstats}=require("../controller/analyticsController");

const router = express.Router();

router.get("/", protect, admin, getAdminstats);

module.exports = router;
