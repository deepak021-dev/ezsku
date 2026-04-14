const User = require("../../models/user")

exports.getUser = async (req, res) => {

    const user = await User.find({ roleID: 0 })

    if (!user) return res.status(400).json({ status: false, message: "User Not Found" })

    res.status(200).json({ status: true, message: "Get User List", userList: user })

}



// updateprofile
exports.updateprofile = async (req, res) => {
    // try{

    const { name, profile_image } = req.body
    const { Admin_id } = req.Admin_id;

    const url = `${process.env.WEB_URL}/${profile_image}`
    const img = 'img src = "' + url + '"'

    const updateuser = await User.findByIdAndUpdate(Admin_id, { name, profile_image }, { new: true })

    if (!updateuser) {
        return res.status(400).json({ status: false, message: "Admin Not Found" })
    }

    res.status(200).json({ status: true, message: "Profile Update Successfully", img , updateuser })
    // }catch(error){
    //     res.status(500).json({message:"Server Error"})
    // }
}






//  user status
exports.Userstatus = async (req, res) => {

    try {

        const { _id, status } = req.body

        if (!_id) return res.status(400).json({ status: false, message: " user Id Required" })

        const  user = await User.findById(_id)

        if (!user) return res.status(400).json({ status: false, message: " user Not Found" })

         user.status = status

        await user.save()

        res.status(200).json({ status: true, message: "Status Change Successfully" })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server error", error })
    }
}




exports.addUser = async (req, res) => {

    // try {
        const { name,user_image } = req.body

        if (!name) return res.status(400).json({ status: false, message: "All Fields  Requierd" })

        const existuser = await User.findOne({ name })

        if (existuser) return res.status(400).json({ status: false, message: "User Already Exists" })

        const user = new User({ name,user_image });
        await user.save();
        res.status(200).json({ status: true, message: "User Add successfull", id: user._id })

    // } catch (error) {
    //     res.status(500).json({ status: false, message: "Server Error" })
    // }
}












