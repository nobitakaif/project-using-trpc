'use client'

import { trpc } from "@/utils/trpc"
import { QueryClient } from "@tanstack/react-query"
import { httpBatchLink } from "@trpc/client"
import { useState } from "react"

export function Provider({children} : {children : React.ReactNode}){
    const [queryClient] = useState(()=> new QueryClient())
    const [trpcClient] = useState(()=>(
        trpc.createClient({
            links : [httpBatchLink({
                url : '/api/trpc',
                headers(){
                    return {
                        authorization : `Bearer ${localStorage.getItem('token')}`
                    }
                }
            })]
        })
    ))
    
    return (
        <trpc.Provider client={trpcClient} queryClient={queryClient}>
            {children}
        </trpc.Provider>
    )
}