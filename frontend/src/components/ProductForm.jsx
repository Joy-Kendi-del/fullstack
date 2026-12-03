import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createProduct } from "@/services/apiProducts"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"

export function ProductForm() {
  const [product,setProduct]=useState({
    name:"",
    price:"",
    quantity:""
  })
  const [loading,setLoading]=useState(false)
  const[error,setError]=useState("")
  const[open,setOpen]=useState(false)
  const queryClient=useQueryClient()
  async function handleCreateProduct(e){
    e.preventDefault()
    try {
      const{name,price,quantity}=product
      if(!name ||!price ||!quantity) return
      setLoading(true)
      setError("")
      const data=await createProduct(product)
      console.log(data)
      queryClient.invalidateQueries({
        queryKey:["products"]
      })
      toast.success("Product created successfully")
      setOpen(false)
    } catch (err) {
      console.error(err)
      setError("failed to create product")
    toast.error("failed to create product")
    }finally{
      setLoading(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Create Product</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Create Product</DialogTitle>
            <DialogDescription>
              Create your products here.
            </DialogDescription>
          </DialogHeader>
      <form onSubmit={handleCreateProduct} id="create-product">
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" value={product.name} onChange={e=>setProduct(prod=>({...prod,name:e.target.value}))} />
            </Field>
            <Field>
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price" value={product.price} onChange={e=>setProduct(prod=>({...prod,price:e.target.value}))}  />
            </Field>
            <Field>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity" value={product.quantity} onChange={e=>setProduct(prod=>({...prod,quantity:e.target.value}))} />
            </Field>
          </FieldGroup>
      </form>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={loading} form="create-product">Save changes</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}
