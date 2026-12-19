import type {ReactNode} from "react";
import Card from "../../../components/ui/Card.tsx";


interface AuthCardProps {
    title: string;
    children: ReactNode;
}

const AuthCard =({title, children} : AuthCardProps) => {

    return (
        <>
            <Card addClass="w-full max-w-sm p-8">
                <h1 className="text-2xl text-center">{title}</h1>
                {children}
            </Card>
        </>
    )
}

export default AuthCard;