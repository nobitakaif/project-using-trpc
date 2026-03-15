import { initTRPC } from '@trpc/server';
import { prisma } from '@/prisma/prisma';

// Context = stuff every procedure can access
export const createContext = () => ({ prisma, userId : undefined as string | undefined });
export type Context = ReturnType<typeof createContext>;

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;