
 const Category = require("../models/category")
 const  Prodect = require("../models/prodect")

 //  to get categorylist

 exports.getcategoryList = async (req, res) => {
    try {
        const category = await Category.find()
      
        res.status(200).json({ status: true, message: "Category List", categoryList: category })

        }catch(error){
         res.status(500).json({status: false , message:"Server Error"})
        
      }
     }







































































































// exports.getcategoryList = async (req, res) => {

//     try {

//         // const category = await Category.find({ "name": "Lapto" })

//         const category = await Category.find()

//         res.status(200).json({ status: true, message: "category list", categoryList: category })

//     } catch (error) {
//         console.log(error);
        
//     }
// }



// exports.deleteCategory = async (req, res) => {

//     try {
//         const { id } = req.body
//         const DeleteCategory = await Category.findByIdAndDelete(id)
//         res.status(200).json({ status: true, message: "Cetegory Deleted" })
//     } catch (error) {
//        console.log(error);
       
//     }
// }