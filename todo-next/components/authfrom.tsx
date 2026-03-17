"use client"
import { trpc } from "@/utils/trpc";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useRef } from "react";
import { Controller, useForm} from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z, { email } from "zod";
import { Field, FieldError, FieldGroup } from "./ui/field";
import { FieldLabel } from "./ui/field";

export default function AuthForm(){

    const form = useForm({
        resolver : zodResolver(z.object({
            email : z.email(),
            password : z.string()
        })),
        defaultValues : {
            email : "",
            password : ""
        }
    })
    const authMutation = trpc.signin.useMutation()

   const onSubmit = async (data : {email: string, password : string})=>{
    const res = await authMutation.mutateAsync({email : data.email, password : data.password})
    console.log("respoiiiiiii-> ",res.token)
   }
    return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
       <FieldGroup>
            <Controller
                name="email"
                render={({field, fieldState})=>(
                    <Field>
                        <FieldLabel>Email</FieldLabel>
                        <Input aria-invalid={fieldState.invalid} type="text" placeholder="enter your email" {...field} />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]}/>
                        )}
                    </Field>
                    
                )}
                control={form.control}
            />
            
            <Controller
                name="password"
                render={({field, fieldState})=>(
                    <Field>
                        <FieldLabel>Password</FieldLabel>
                        <Input aria-invalid={fieldState.invalid} type="password" placeholder="enter your password" {...field} />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]}/>
                        )}
                    </Field>
                    
                )}
                control={form.control}
            />
            <Button className="w-full" >Login</Button>
       </FieldGroup>
        
    </form>
    )
} 