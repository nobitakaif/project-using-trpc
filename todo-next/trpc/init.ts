import { initTRPC, TRPCError } from '@trpc/server';
import { prisma } from '@/prisma/prisma';
import jwt, { type JwtPayload } from "jsonwebtoken"

// Context = stuff every procedure can access
export const createContext = ({req}:{req: Request}) => ({ prisma, userId : undefined as string | undefined, req});
export type Context = ReturnType<typeof createContext>;

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

const authMiddleware = t.middleware(async ({ ctx, next }) => {
  console.log("inside middleware")
  const token = ctx.req.headers.get("authorization")?.split(" ")[1]
  console.log("jwt_secret -> ", process.env.JWT_SECRET)
  console.log("token is -> ",token)

  if(!token){
    throw new TRPCError({
        code : "UNAUTHORIZED",
        message : "token is not present"
    })
  }
  let  decodedToken :JwtPayload;
  try{
    decodedToken = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload
    console.log("decoded token -> ",decodedToken)
  }catch(e){
    throw new TRPCError({
        message : "token in incorrect",
        code : "UNAUTHORIZED"
    })
  }
  return next({
    ctx : {
        ...ctx,
        userId : decodedToken.userId
    }
  })
});

export const protectedProcedure = publicProcedure.use(authMiddleware)