"use client"
import { trpc } from "@/utils/trpc";


export default function Home() {

  const {data, error, isLoading} = trpc.sayHello.useQuery({name : "bitch"})
  if(isLoading){
    return <div>
      Loading.....
    </div>
  }
  if(error){
    return <div>
      Something went wrong 
    </div>
  }
  return <div>
    Alright {data?.name}
  </div>
}
