import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProduct as updateProductApi} from "@/services/apiProducts";
import { toast } from "sonner";

export function useUpdateProduct(){
    const queryClient=useQueryClient()
const{mutate:updateProduct,isPending,isError}=useMutation({
    mutationKey:["products","update"],
    mutationFn:({productId,product})=>updateProductApi(productId,product),
    onSuccess:()=>{
        queryClient.invalidateQueries({
            queryKey:["products"]
        })
        toast.success("product updated successfully")
    },
    onError:(error)=>{
        console.error(error)
 toast.error("failed to update product")
    }
})
return{updateProduct,isPending,isError}
}
