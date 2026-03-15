import { appRouter } from "@/trpc";
import { createContext } from "@/trpc/init";

export const serverClient = appRouter.createCaller(createContext())