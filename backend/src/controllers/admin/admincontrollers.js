const User = require('../../models/user');
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const { sendEmail } = require('../../config/email.config');
// const otp = genrateotp()



function genrateotp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}
//  if (password !== confirmpassword) return res.status(400).json({ status: false, message: "ConfirmPassword Or Password Are Not Same" })


//  Admin to login of Admin
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const loginadmin = await User.findOne({ email })


        if (!loginadmin) {
            res.status(400).json({ status: false, message: "User Not Found" })
        }

        let isMatch = await bcrypt.compare(password, loginadmin.password)

        //to create token
        const token = jwt.sign({ Admin_id: loginadmin._id }, process.env.JWT_SECRET, {
            expiresIn: '1D'
        });

        if (isMatch) {
            await loginadmin.save();
            return res.status(200).json({ status: true, message: "Login Verified", token })
        } else {
            return res.status(400).json({ status: false, message: "Password Is Wrong" })
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error" })


    }
};



// forgetpassword


exports.forgetpassword = async (req, res) => {
    try {
        const { email } = req.body;

        const forgetuser = await User.findOne({ email })
        if (!forgetuser) {
            if (forgetuser.roleID != 1) res.status(400).json({ status: false, message: "User Not Found" })
        }

        const newotp = genrateotp()
        forgetuser.otp =newotp

        await forgetuser.save()
        await sendEmail(email,"Your otp code",newotp)
        res.status(200).json({ status: true, message: "Please Chack Your Email To Verify Otp"})
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" })

    }
}



//verifyotp

exports.verifyotp = async (req, res) => {
    try {

        const { otp, email } = req.body;
        const Admin = await User.findOne({ email });
        if (!Admin) {
            res.status(404).json({ status: false, message: "User Not Found" })
         }
         if (Admin.otp == otp) {
            Admin.isotpverified = 1;
            await Admin.save();
            return res.status(200).json({ status: true, message: "Otp Verified" })
         } else {
            return res.status(400).json({ status: false, message: " Invalid Otp" })
         }
       } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }

}

//to resetpassword of Admin
exports.resetPassword = async (req, res) => {
    try {
        const { email, password, confirmPassword } = req.body

        if (!email || !password || !confirmPassword) return res.status(400).json({ status: false, message: "All fields required " })

        if (password !== confirmPassword) return res.status(400).json({ status: false, message: "Password do not match" })

        const existAdmin = await User.findOne({ email });
        if (!existAdmin) return res.status(400).json({ status: false, message: "Admin Not Found" })

        let newPassword = await bcrypt.hash(password, 10) // convert bcrypt form password

        existAdmin.password = newPassword

        await existAdmin.save()

        res.status(200).json({ status: true, message: "Password reset successfully" })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error })
    }
}


exports.resendotp = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email })
        if (!user) {
            res.status(404).json({ status: "false", message: "User Not Found" });
        }
        const newotp = genrateotp()
        user.otp = newotp

        await user.save()
        await sendEmail(email,"Your otp code",newotp)
        res.status(200).json({ status: true, message: " Otp Resend Successfully"})

    } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }
}





exports.adminprofile = async (req, res) => {
    // try{                
    //  const{name,profile_image}=req.body
    // const{user_id} = req.user;
    const { Admin_id } = req.Admin_id

    const admin = await User.findById(Admin_id)

    if (!admin) return res.status(400).json({ status: false, message: "Admin Not Found" })

    res.status(200).json({ status: true, message: "Get Admin Profile", AdminData: admin    })

}