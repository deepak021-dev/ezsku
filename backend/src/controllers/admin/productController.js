const Product = require("../../models/prodect")
const Category = require("../../models/category")


//product add
exports.addprodect = async (req, res) => {
    // try {
        const { name, description, price, category } = req.body

        const ExistsProduct = await Product.findOne({ name })

        if (ExistsProduct) return res.status(400).json({ status: false, message: "Porduct Already Exists" })

        const categoryy = await Category.findById(category)

        if (!categoryy) return res.status(400).json({ status: false, message: "Category not found plese add category" })

        const productUser = new Product({
            name,
            description,
            price,
            category
        })

        await productUser.save()

        res.status(201).json({ status: true, message: "Product created successfull", _id: productUser._id })
    // } catch (error) {
    //     res.status(500).json({ status: false, message: "Server error" })
    // }
}




exports.editprodect = async (req, res) => {

    try {
        const { price, id,name } = req.body

        const Existuser = await Product.findByIdAndUpdate(id, { price,name }, { new: true })

        if (!Existuser) res.status(400).json({ status: false, message: "Product Not Found" })

        res.status(200).json({ status: true, message: "Product Updated Successfull" })
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error })
    }
}


exports.prodectList = async (req, res) => {
  try {
    const productList = await Product.find()
      .populate("category", "name");

    res.status(200).json({
      productList
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.prodectdetails = async (req, res) => {

    try {

        const { id } = req.body

        if (!id) {
            return res.status(400).json({ status: false, messsage: " Product Id Require" })
        }

        const product = await Product.findById(id)

        if (!product) {
            return res.status(400).json({ status: false, message: "Product Not Found" })
        }

        res.status(200).json({ status: true, message: "Product Detile's", product })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server error" })
    }
}




exports.prodectstatus = async (req, res) => {

    try {

        const { id, status } = req.body

        if (!id) return res.status(400).json({ status: false, message: "Product Id Required" })

        const products = await Product.findById(id)

        if (!products) return res.status(400).json({ status: false, message: "Product Not Found" })

        products.status = status

        await products.save()

        res.status(200).json({ status: true, message: "Status Change Successfully" })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server error", error })
    }
}




exports.deleteprodect = async (req, res) => {

    try {

        const { id } = req.body

        if (!id) {
            return res.status(400).json({ status: false, message: "Product ID is required" })
        }

        const products = await Product.findById(id)

        if (!products) {
            return res.status(404).json({
                status: false,
                message: "Product not found"
            });
        }

        await Product.findByIdAndDelete(id)

        res.status(200).json({ status: true, message: "Product deleted successfully" })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server error ", error })
    }
}






exports.getOneProdect = async (req, res) => {

    try {
        const { id } = req.body;

        const prodect = await Product.findById(id);
        if (!prodect) return res.status(404).json({ message: 'Prodect Not Found' });

        await Product.save();

        res.status(200).json({ status: true, message: 'Fetch Successfully!', oneProdect : prodect });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Server Error' });
    }
};