require('dotenv').config();
const path = require('path')
// const {sendEmail}=require('./config/email.config')
const authRoutes =require('./routes/authRoutes');
const categoryRoutes =require('./routes/categoryRoutes');
const userRoutes =require('./routes/userRoutes');
const prodectRoutes = require('./routes/prodectRouter');
const express = require('express');

// sendEmail("mukeshkumawat982854@gmail.com", "testemail","asdfghj");

const connectDB =require('./config/db');
const adminRouter =require('./routes/adminRouter');
const userAdminRouter = require("./routes/userAdminRouter")
const cors = require("cors")



const AdminDashboard = require('./routes/dashboardRouter');
const AdminRouter = require("./routes/adminRouter")
const CategoryRouter = require("./routes/CategoryRouter")
const adminProdectRouter = require("./routes/adminProdectRouter")


const app = express();
const PORT = process.env.PORT||5000;
connectDB();


app.use(cors())
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use('/api/category',categoryRoutes);
app.use('/api/user',userRoutes);
app.use('/api/prodect',prodectRoutes);
app.use('/api/admin',adminRouter)

app.use("/Admin", AdminRouter)
app.use("/Admin/user", userAdminRouter)
app.use("/Admin/Category", CategoryRouter)
app.use("/Admin/product",adminProdectRouter)
app.use("/Admin/dashboard",AdminDashboard)
app.use("/user-panel", express.static(path.join(__dirname,'..','user-panel-frontend')));

app.use(express.static(path.join(__dirname,'..','uploads')));


app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
}); 



 





// kuldeepratiwal642@gmail.com // gwlbepwnarjbetdw


































































// exports.forgotPassword = async (req , res) => {

//     const { email , newPassword } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: 'User not found' });

//     const forgotPass = await bcrypt.hash(newPassword, 10);
//     user.password = forgotPass;

//     await user.save();
//     res.json({ message: 'Password forgot successfully' });
// };

