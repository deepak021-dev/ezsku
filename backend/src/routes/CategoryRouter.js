const express = require("express")
const Router = express.Router()
const verifyAdmin = require("../middlewares/verifyadmin")
const uploadMiddleware = require("../middlewares/uplodemiddlewares")
const { addCategory, editCategory, getcategoryList, deleteCategory, Categorystatus, getOneCategory} = require("../controllers/admin/categoryController")


Router.post("/addCategory", verifyAdmin,uploadMiddleware, addCategory)
Router.post("/editCategory", verifyAdmin, uploadMiddleware, editCategory)
Router.post("/getcategoryList", verifyAdmin, getcategoryList)
Router.post("/deleteCategory", verifyAdmin, deleteCategory);
Router.post('/Categorystatus', verifyAdmin, Categorystatus)
Router.post('/getOneCategory', verifyAdmin, getOneCategory)
module.exports = Router