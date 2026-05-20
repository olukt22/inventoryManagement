const Product = require("../models/productModel")

exports.createProduct = async(req, res) =>{ 
    try{
    const {name, price, quantity} = req.body
    if (!name || price === undefined || quantity === undefined){
        return res.status(400).json({message: "all fields are required"});
    }
    const newProduct = await Product.create(req.body)
    return res.status(200).json({
        message: "product created successfully", product: newProduct });
}
catch(error)
{
    console.log(error)
    return res.status(500).json({message: "server error", error: error.message})
}
}

exports.getProducts = async(req, res)=> {
    try{
        const allProduct = await Product.find()
        return res.status(200).json({message: "products retrieved successfully", product: allProduct})
    }
    catch(error)
    {
        console.log(error)
        return res.status(500).json({message: "server error", error: error.message});
    }
}
exports.getProductById = async(req, res) =>{
    try{
        const {id} = req.params;
        const foundProduct = await Product.findById(id)

        if (!foundProduct){
            return res.status(404).json({message: "product not found"});
        }
            return res.status(200).json({message: "product retrieved successfully", product: foundProduct})
    }
    catch(error)
    {
        console.log(error)
        return res.status(500).json({message: "server error", error: error.message});
    }
}
exports.updateProduct = async(req, res)=> {
    try{
        const {id} = req.params;
        const updateData = req.body;

        if (!updateData || Object.keys(updateData).length === 0){
            return res.status(400).json({message: "product update data is required"});
        }
        const updatedProduct = await Product.findByIdandUpdate(id, updateData, {new: true});

        if (!updatedProduct){
            return res.status(400).json({message: "product not yet updated"});
        }
        return res.status(200).json({message: "product updated successfully", product: updatedProduct})
    }
    catch(error)
    {
        console.log(error)
        return res.status(500).json({message: "server error", error: error.message})
    }
}

// delete
exports.deleteProduct = async()=> {
    try{
        const {id} = req.params
        const deletedProduct = await Product.findByIdandDelete(id);

        if (!deletedProduct){
            return  res.status(404).json({message: "product not found to delete"});
        }
        return res.status(200).json({message: "product deleted", product: deletedProduct})
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({message: "server error", error: error.message})
    }

}