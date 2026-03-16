"use client"
import { trpc } from "@/utils/trpc";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useRef } from "react";


export default function AuthForm(){

    const emailRef = useRef<HTMLInputElement | null>(null)
    const passwordRef = useRef<HTMLInputElement | null>(null)
    const authMutation = trpc.signin.useMutation()

    const onSubmit = (e:React.FormEvent)=>{
        e.preventDefault()
        const email = emailRef.current?.value
        const password = passwordRef.current?.value
        const res = authMutation.mutate({email : email!,password : password!})
        console.log(res)
    }
    
    return (
    <form onSubmit={onSubmit}>
        <div className="flex flex-col gap-3">
            <div>
                <Label className="text-lg font-bold"> Email </Label>
                <Input type="text" placeholder="enter your email" ref={emailRef}/>
            </div>
            <div>
                <Label className="text-lg font-bold">Password </Label>
                <Input type="password" placeholder="enter your password" ref={passwordRef}/>
            </div>
        </div>
        <div className="mt-3">
            <Button className="w-full" type="submit">Login</Button>
        </div>
    </form>
    )
}