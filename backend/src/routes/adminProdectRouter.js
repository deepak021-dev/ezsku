const express = require('express');

const verifyadmin = require("../middlewares/verifyadmin");
const uploadMiddleware = require("../middlewares/uplodemiddlewares")
const {prodectList,addprodect ,editprodect,deleteprodect,prodectdetails,prodectstatus} = require('../controllers/admin/productController');

const router = express.Router();


// router.post('/getprodectList',verifyadmin, getprodectList);
router.post('/addprodect',verifyadmin,addprodect);
router.post ('/editprodect',verifyadmin,editprodect);
router.post('/deleteprodect',verifyadmin,deleteprodect);
router.post('/prodectList',verifyadmin,prodectList);
router.post('/prodectdetails',verifyadmin,prodectdetails);
router.post('/prodectstatus',verifyadmin,prodectstatus);
module.exports = router;