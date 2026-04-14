const User = require("../models/user");
const bcrypt = require("bcryptjs");

const buildProfilePayload = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    country: user.country,
    countrycode: user.countrycode,
    status: user.status,
    roleID: user.roleID,
    profile_image: user.profile_image || null,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
});

exports.getprofile = async (req, res) => {
    try {
        const { user_id } = req.user;
        const user = await User.findById(user_id);

        if (!user) {
            return res.status(404).json({ status: false, message: "User Not Found" });
        }

        return res.status(200).json({
            status: true,
            message: "Profile Fetch Successfully",
            profile: buildProfilePayload(user)
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

exports.changepassword = async (req, res) => {
    try {
        const { newPassword, currentPassword } = req.body;
        const { user_id } = req.user;
        const changeuser = await User.findById(user_id);
        if (!changeuser) {
            return res.status(400).json({ status: false, message: "User Not Found" });
        }

        const pass = await bcrypt.compare(currentPassword, changeuser.password);
        if (pass) {
            const hashedPassword = await bcrypt.hash(newPassword, 10);

            changeuser.password = hashedPassword;
            await changeuser.save();
            return res.status(200).json({ status: true, message: "Password Update Successfully" });
        }

        return res.status(400).json({ status: false, message: "Password Is Wrong" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

exports.updateprofile = async (req, res) => {
    try {
        const { name, profile_image } = req.body;
        const { user_id } = req.user;

        const updateData = {};
        if (name) updateData.name = name;
        if (profile_image) updateData.profile_image = profile_image;

        const updateuser = await User.findByIdAndUpdate(user_id, updateData, { new: true });

        if (!updateuser) {
            return res.status(400).json({ status: false, message: "User Not Found" });
        }

        const img = profile_image
            ? 'img src = "' + `${process.env.WEB_URL || ""}/${profile_image}` + '"'
            : null;

        res.status(200).json({
            status: true,
            message: "Profile Update Successfully",
            img,
            profile: buildProfilePayload(updateuser)
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

exports.updatemobile = async (req, res) => {
    try {
        const { mobile } = req.body;
        const { user_id } = req.user;
        const user = await User.findById(user_id);

        if (!user) {
            return res.status(404).json({ status: false, message: "User Not Found" });
        }

        if (!mobile) {
            return res.status(400).json({ status: false, message: "Mobile Is Require" });
        }

        if (mobile !== user.mobile) {
            return res.status(400).json({ status: false, message: "Please Enter The Register Mobile Number" });
        }

        const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
        user.otp = newOtp;
        await user.save();

        res.status(200).json({ status: true, message: "Otp Send To Mobile Number", otp: newOtp });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

exports.verifymobile = async (req, res) => {
    try {
        const { otp, newmobile } = req.body;
        const { user_id } = req.user;
        const user = await User.findById(user_id);

        if (!user) {
            return res.status(400).json({ status: false, message: "User Not Found" });
        }

        if (String(user.otp) !== String(otp)) {
            return res.status(400).json({ status: false, message: "Invalid Otp" });
        }

        if (user.mobile == newmobile) {
            return res.status(400).json({ status: false, message: "Mobile Number Already Exit" });
        }

        user.mobile = newmobile;
        user.otp = null;
        await user.save();

        res.status(200).json({
            status: true,
            message: "OTP Verified Successfully",
            profile: buildProfilePayload(user)
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
