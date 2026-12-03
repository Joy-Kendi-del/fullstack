import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { deleteProduct } from "@/services/apiProducts"
import { useQueryClient } from "@tanstack/react-query"
import { Trash } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

export function DeleteProduct({product}) {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const queryClient=useQueryClient()
    async function handleDeleteProduct(){
        try {
            setLoading(true)
            setError("")
            const data=await deleteProduct(product._id)
            console.log(data);
            queryClient.invalidateQueries({
              queryKey:["products"]
            })
            toast.success("product deleted successfully")
        } catch (err) {
            console.error(err);
            setError("failed to delete product")
            toast.error("failed to delete product")
        }finally{
            setLoading(false)
        }
    }
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive"><Trash/></Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {product.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeleteProduct} disabled={loading}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
