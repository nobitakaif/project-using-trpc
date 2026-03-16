

"use client"
import Auth from "@/components/form";
import { trpc } from "@/utils/trpc";




export default function Home() {

  const {data, isPending, error} = trpc.me.useQuery()
  
  console.log("page.tsx userId",data)

 
  return <div className="h-screen w-full flex justify-center items-center">
    <div className="w-md h-72 ">
      <Auth/>
    </div>
  </div>
}
