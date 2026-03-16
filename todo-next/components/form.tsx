
import AuthForm from "./authfrom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"

export default function Auth(){
    return <div className="">
        <Card>
            <CardDescription className="border-none">
                <CardHeader className="border-none">
                    <CardTitle className="text-2xl text-center font-bold">
                        Auth page
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <AuthForm/>
                </CardContent>
            </CardDescription>
        </Card>

    </div>
}
