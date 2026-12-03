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
import { useUpdateProduct } from "@/hooks/useUpdateProduct"
import { Edit } from "lucide-react"

import { useState } from "react"

export function UpdateProduct({currentProduct}) {
  const [product,setProduct]=useState({
    name:currentProduct.name,
    price:currentProduct.price,
    quantity:currentProduct.quantity
  })
  const[open,setOpen]=useState(false)

  const{updateProduct,isPending}=useUpdateProduct()
  function handleUpdateProduct(e){
    e.preventDefault()
    const{name,price,quantity}=product
    if(!name||!price||!quantity)return 
    updateProduct({productId:currentProduct._id,product})
    setOpen(false)
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="icon"><Edit/></Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle> Update {currentProduct.name}</DialogTitle>
            <DialogDescription>
            Update {currentProduct.name} here.
            </DialogDescription>
          </DialogHeader>
      <form onSubmit={handleUpdateProduct} id="update-product">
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
            <Button type="submit" disabled={isPending} form="update-product">Save changes</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}
