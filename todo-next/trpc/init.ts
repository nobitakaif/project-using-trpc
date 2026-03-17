import { initTRPC, TRPCError } from '@trpc/server';
import { prisma } from '@/prisma/prisma';
import jwt, { type JwtPayload } from "jsonwebtoken"
import { cookies } from 'next/headers';

// Context = stuff every procedure can access
export const createContext = async ({req}:{req: Request}) => {
  const cookieHeader = req.headers.get("cookie")

  const token = cookieHeader
    ?.split("; ")
    .find((c) => c.startsWith("token="))
    ?.split("=")[1]

  return { prisma, userId : undefined as string | undefined, req, token}
};
export type Context = Awaited<ReturnType<typeof createContext>>;

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

const authMiddleware = t.middleware(async ({ ctx, next }) => {
  const token = (await ctx).token
  if (!token) {
    throw new Error("Unauthorized")
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
    userId: string
  }

  return next({
    ctx: {
      ...ctx,
      userId: decoded.userId
    }
  })
});

export const protectedProcedure = publicProcedure.use(authMiddleware)