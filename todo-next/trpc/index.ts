import z from "zod";
import { publicProcedure, router } from "./init";

export const appRouter = router({
    sayHello : publicProcedure
        .input(z.object({
            name : z.string()
        }))
        .query(async(opts) =>{
            console.log(opts.ctx.userId)
            console.log("this is prisma  "+opts.ctx.prisma)
            return {
                name : opts.input.name
            }
        } )
})

export type AppRouter = typeof appRouter