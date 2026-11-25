"use client"
import { api, routes } from "@/lib/api/common"
import { useQuery } from "@tanstack/react-query"

const useCurrentUser = () => {
    const query =  useQuery({
        queryKey: ["user"],
        queryFn: () => api.get({ url: routes.me }),
        staleTime: 1000 * 60 * 30
    })

    const user =  query.data
    // console.log(user)
    if(user?.success){
        return user.data
    }
    return null
}

export default useCurrentUser