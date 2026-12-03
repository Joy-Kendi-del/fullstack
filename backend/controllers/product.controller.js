import { Product } from "../models/product.model.js"

export async function createProduct(req,res){
    const{name,quantity,price}=req.body
    try {
        const product=await Product.create({name,quantity,price})
        res.status(200).json({
            success:true,
            message:"Product created successfully",
            product
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message||"failed to create product"
        })
    }
}

export async function getProducts(req,res){
    try {
        
    const products=await Product.find({}).sort({updatedAt:-1})
    res.status(200).json({
        success:true,
        message:"fetched products successfully",
        products 
    })


    } catch (error) {
         res.status(400).json({
            success:false,
            message:error.message||"failed to get products"
         })
    }
}

export async function getProduct(req,res){
 const{id}=req.params
    try {
        const product=await Product.findById(id)
        if(!product){
            res.status(404).json({
                success:false,
                message:"product not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"product fetched successfully",
            product
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message||"failed to get product"
         })
    }
}

export async function updateProduct(req,res){
    const{name,quantity,price}=req.body
    const{id}=req.params
try {
    const product=await Product.findByIdAndUpdate(id,{name,quantity,price})
    if(!product){
        res.status(404).json({
            success:false,
            message:"product not found"
        })   
    }
    const updatedProduct=await Product.findById(id)
    res.status(200).json({
        success:true,
        message:"product updated successfully",
        product:updatedProduct
    })

} catch (error) {
    res.status(400).json({
            success:false,
            message:error.message||"failed to update product"
         })
}
} 

export async function deleteProduct(req,res){
    const{id}=req.params
try {
    const product=await Product.findByIdAndDelete(id)
    if(!product){
        res.status(404).json({
            success:false,
        message:"product not found"
        })
    
    }
    res.status(200).json({
        success:true,
        message:"product deleted successfully"
    })
} catch (error) {
    res.status(400).json({
            success:false,
            message:error.message||"failed to delete product"
         })
}
}