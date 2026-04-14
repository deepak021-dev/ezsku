const express = require('express');

const verifiyToken = require("../middlewares/verifyToken");
// const uploadMiddleware = require("../middlewares/uplodemiddlewares")
const {getprodectList} = require('../controllers/prodectController');

const router = express.Router();


router.post('/getprodectList',verifiyToken, getprodectList);

module.exports = router;