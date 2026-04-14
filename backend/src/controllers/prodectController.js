const Prodect = require("../models/prodect")


//   getprodectList
exports.getprodectList = async (req, res) => {
    try {
        const prodect = await Prodect.find()
        res.status(200).json({ status: true, message: "Prodect List", prodectList: prodect })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error" })


    }
}
