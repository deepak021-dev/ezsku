const jwt =require("jsonwebtoken");

const verifyadmin = (req,res,next)=>{

    const authHeader = req.headers["authorization"];
  
    if(!authHeader ||! authHeader.startsWith("Bearer"))
    {
       return res.status(401).json({status:false,message: "Access denied admin provided."})
    }
    const admin = authHeader.split(" ")[1];
    try{

        const decoded = jwt.verify(admin,process.env.JWT_SECRET);
        req.Admin_id = decoded;
        next();
    }catch{
        return res.status(401).json({message:" Invalidtoken. "});
    }
};
module.exports = verifyadmin;
