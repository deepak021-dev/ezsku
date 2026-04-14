const express = require('express');
const router = express.Router();
const verifiyToken = require("../middlewares/verifyToken")
const uploadMiddleware = require("../middlewares/uplodemiddlewares")
const { getprofile, changepassword, updateprofile,verifymobile,updatemobile } = require("../controllers/userControler");




router.post('/getprofile',verifiyToken,getprofile);
router.post('/changepassword',verifiyToken, changepassword);
router.post('/updateprofile', verifiyToken,uploadMiddleware, updateprofile);
router.post('/updatemobile',verifiyToken,updatemobile);
router.post('/verifymobile',verifiyToken,verifymobile);

module.exports = router;
