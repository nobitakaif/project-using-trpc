import z, { email } from "zod";
import { protectedProcedure, publicProcedure, router } from "./init";
import jwt from "jsonwebtoken"
import { cookies } from "next/headers";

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
        } ),
    signup : publicProcedure
        .input(z.object({
            email : z.string(),
            password : z.string()
        }))
        .output(z.object({
            userId : z.string()
        }))
        .mutation(async (opts) =>{
            const {email, password} = opts.input
            const userId = await opts.ctx.prisma.user.create({
                data : {
                    email,
                    password 
                }
            })
            return {
                userId : userId.id
            }
        }),
    signin : publicProcedure
        .input(z.object({
            email : z.string(),
            password : z.string()
        }))
        .output(z.object({
            token : z.string().optional(),
            msg : z.string().optional()
        }))
        .mutation(async (opts) =>{
            const isUser = await opts.ctx.prisma.user.findFirst({
                where : {
                    email : opts.input.email
                }
            })
            if(!isUser){
                return {
                    msg : "email is incorrect!"
                }
            }

            const checkPassword = isUser.password == opts.input.password
            if(!checkPassword){
                return {
                    msg : "password is incorrect!"
                }
            }
            console.log("reached here")
            const token =  jwt.sign({
                userId : isUser.id   
            },process.env.JWT_SECRET!);
            (await cookies()).set("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: "lax",
                path: "/"
            })
            return {
                token 
            }
        }),
    me : protectedProcedure
        .query(async ({ctx})=>{
            
            console.log("inside routes ->",ctx.userId)
            return {
                userId : ctx.userId
            }
        })
    
})



export type AppRouter = typeof appRouter