const express = require('express');
// const uploadMiddleware = require("../middlewares/uplodemiddlewares")
const verifiyToken = require("../middlewares/verifyToken")
const { getcategoryList} = require('../controllers/categoryController');


const router = express.Router();

router.post('/getcategoryList',verifiyToken,getcategoryList);

module.exports = router;