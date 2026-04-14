const express = require('express');
const router = express.Router();
const verifiyadmin = require("../middlewares/verifyadmin")

const { login, forgetpassword, verifyotp, resetPassword, resendotp, adminprofile } = require('../controllers/admin/admincontrollers');


router.post('/login', login);
router.post('/forgetpassword', forgetpassword);
router.post('/verifyotp', verifyotp);
router.post('/resetPassword', resetPassword)
router.post('/resendotp', resendotp)
router.post('/adminprofile', verifiyadmin, adminprofile)

module.exports = router;