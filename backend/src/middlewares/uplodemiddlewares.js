const fs = require('fs');
const multer = require('multer');
const path = require('path');
const { v4:uuidv4 } = require('uuid');

const storage = multer.diskStorage({
    destination:function (req,file,cb){
        const folderName = file.fieldname;
        const uploadPath = `uploads/${folderName}`;

        //Create the directory if it doesn't exist

        fs.mkdirSync(uploadPath,{recursive:true});
        cb(null,uploadPath);

    },
      filename:function(req,file,cb){
        const fieldname =file.fieldname;
        const ext = path.extname(file.originalname);
        const uniqueFileName =`${uuidv4()}_${Date.now().toString()}${ext}`;
        cb(null,uniqueFileName);
    }

});


const upload =multer({
    storage:storage,
    limits:{fileSize:2 * 1024 * 1024},   //2mb file size limit
    fileFilter:function (req,file,cb){
        // console.log(file);
        
        const allowedType = /jpeg|jpg|png|pdf|/;
        const mimetype = allowedType.test(file.mimetype);
        const extname = allowedType.test(path.extname(file.originalname).toLowerCase())
        if(mimetype && extname){
            return cb(null,true);
        }
        cb(new Error('Error:Only image (jpeg,jpg,png)and pdf file ar allowed'))
    }

});

const uploadFildes = upload.fields([
    {name:'profile_image',maxCount:1},
    {name:'category_image',maxCount:1},
    {name:'prodect_image',maxCount:3} 
    
])

const uplodMiddleware = (req,res,next)=>{

    uploadFildes(req,res,function(err){
        if(err instanceof multer.MulterError){
            return res.status(400).json({status:false,message:err.message});

        }else if (err){
      return res.status(400).json({status : false,message: err.message});
        }

     ['profile_image',"category_image","prodect_image"].forEach(field =>{
        if(req.files[field]){
            const filePath = req.files[field][0].path;

            const fileName = path.basename(filePath)
            req.body [field]=`${field}/${fileName}`
        }
     });

   next();
   
    });
};
module.exports = uplodMiddleware;