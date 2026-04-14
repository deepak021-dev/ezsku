const express = require('express');
const router = express.Router();
const verifiyadmin = require("../middlewares/verifyadmin")
const uploadMiddleware = require("../middlewares/uplodemiddlewares")


const { getUser , updateprofile ,Userstatus } = require("../controllers/admin/userController")

router.post("/getUser", getUser);
router.post("/updateprofile",verifiyadmin ,uploadMiddleware, updateprofile);
router.post("/Userstatus",verifiyadmin,Userstatus);

module.exports = router;