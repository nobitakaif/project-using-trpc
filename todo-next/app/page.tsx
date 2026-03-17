import Auth from "@/components/form"
import { appRouter } from "@/trpc"
import { createContext } from "@/trpc/init"
import { headers } from "next/headers"



export default async function Home() {
const nextHeaders = await headers()
  const caller = appRouter.createCaller(
    await createContext({
      req: new Request("http://localhost", {
        headers: nextHeaders
      })
    })
  )

  const data = await caller.me()

  console.log("server user ->", data)

  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="w-md h-72">
        <Auth />
        {data?.userId}
      </div>
    </div>
  )
}
