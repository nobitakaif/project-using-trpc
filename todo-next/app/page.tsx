
import { trpc } from "@/utils/trpc";
import { serverClient } from "@/utils/trpc-server";


export default async function Home() {

  const result = await serverClient.sayHello({name : "same"})
  
  return <div>
    Alright {result.name}
  </div>
}
