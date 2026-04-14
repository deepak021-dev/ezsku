const express= require('express');
const  router = express.Router();

const {register, verifyotp,resendotp,login,forgetpassword,resetpassword }= require('../controllers/authcontrollers');


router.post('/register',register);
router.post('/verifyotp',verifyotp);
router.post('/resendotp',resendotp);
router.post('/login',login);
router.post('/forgetpassword',forgetpassword);
router.post('/resetpassword',resetpassword);


module.exports = router;