const User = require("../models/user");
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');


function genrateotp() {
    return Math.floor(100000 + Math.random() * 900000);
}


// to create the registration of user

exports.register = async (req, res) => {

    const { name, email, mobile, country, countrycode, status, password, confirmpassword } = req.body


    const ExistingUser = await User.findOne({ email })
    if (ExistingUser) return res.status(400).json({ message: 'Email Already Exists' })

    const hashedPassword = await bcrypt.hash(password, 10)
    const otp = genrateotp()

    if (password !== confirmpassword) return res.status(400).json({ status: false, message: "ConfirmPassword Or Password Are Not Same" })

    const user = new User({
        name,
        email,
        mobile,
        country,
        countrycode,
        status,
        otp,
        isotpverified: 0,
        password: hashedPassword,
        confirmpassword,

    });

    await user.save();
    res.status(201).json({ status: true, userId: user.id, message: 'Send Otp On Your Verified', otp })

}


// to verifyotp of user
exports.verifyotp = async (req, res) => {
    try {

        const { otp, email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            res.status(404).json({ status: false, message: "User Not Found" })
        }

        if (user.otp == otp) {
            user.isotpverified = 1;

            const token = jwt.sign({ user_id: user._id }, process.env.JWT_SECRET, {
                expiresIn: '1D'
            });

            await user.save();
            return res.status(200).json({ status: true, message: "Otp Verified", token })

        } else {

            return res.status(400).json({ status: false, message: " Invalid Otp" })
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error" })

    }

}


// to resendotp of user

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
        res.status(200).json({ status: true, message: " Otp Resend Successfully", otp: newotp })

    } catch (error) {
        res.status(500).json({ message: "Server Error" })

    }
}






// to login of user

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const loginuser = await User.findOne({ email })
        if (!loginuser) {
            res.status(400).json({ status: false, message: "User Not Found" })
        }

        let isMatch = await bcrypt.compare(password, loginuser.password)

        //to create token
        const token = jwt.sign({ user_id: loginuser._id }, process.env.JWT_SECRET, {
            expiresIn: '1D'
        });

        if (isMatch) {

            await loginuser.save();
            return res.status(200).json({ status: true, message: " Loginpassword  Verified", token })
        } else {
            return res.status(400).json({ status: false, message: "Password Is Wrong" })
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error" })


    }
};




// to forgetpassword of user

exports.forgetpassword = async (req, res) => {
    try {
        const { email } = req.body;

        const forgetuser = await User.findOne({ email })
        if (!forgetuser) {
            res.status(400).json({ status: false, message: "User Not Found" })
        }

        const newotp = genrateotp()
        forgetuser.otp = 
        newotp

        await forgetuser.save()
        res.status(200).json({ status: true, message: "Please Chack Your Email To Verify Otp", otp: newotp })
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" })

    }
}



//to resetpassword of user

exports.resetpassword = async (req, res) => {
    try {
        const { userId, newPassword, confirmPassword } = req.body;


        const user = await User.findById(userId);
        if (!user) {
            return res.status(400).json({ status: false, message: "User Not Found" })
        }

        if (newPassword !== confirmPassword)
            return res.status(400).json({ status: false, message: "ConfirmPassword Or Password Are Not Same" })

        const resetPassword = await bcrypt.hash(newPassword, 10)
        user.password = resetPassword

        await user.save();
        res.status(200).json({ status: true, message: "Reset Password Successfully" })
    } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }
};









































































