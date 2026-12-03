import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/apiProducts";

export function useProducts(){
    const{data,isLoading,isError}=useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    })
    return {products:data?.products,isLoading,isError}
}