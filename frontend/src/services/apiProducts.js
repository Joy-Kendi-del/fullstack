import { apiUrl } from "@/lib/utils"
import axios from "axios"

const url=`${apiUrl}/products`
export async function getProducts(){

    try {
        const res=await axios.get(url)
        const data=res.data
        console.log(data)
        return data
    } catch (error) {
        console.error(error||"failed to fetch products")
        return null
    }
}
export async function createProduct(product){
    try {
        const res=await axios.post(url,product)
        const data=res.data
        console.log(data) 
        return data
    } catch (error) {
        console.error(error||"failed to create product")
        return null
    }
}
export async function deleteProduct(id){
    try {
        const res=await axios.delete(`${url}/${id}`)
        const data=res.data
        console.log(data);
        return data
        
    } catch (error) {
        console.error(error||"failed to create product")
        return null
    }
}
export async function updateProduct(id,product){
try {
    const res=await axios.put(`${url}/${id}`,{
        name:product.name,
        price:product.price,
        quantity:product.quantity

    })
    const data= res.data
    return data
} catch (error) {
    console.error(error||"failed to update product")
    return null
}
}