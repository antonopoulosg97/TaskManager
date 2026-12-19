import type {ReactNode} from "react";


interface AuthCardProps {
    title: string;
    children: ReactNode;
}

const AuthCard =({title, children} : AuthCardProps) => {

    return (
        <>
            <div className="w-full max-w-sm p-8 bg-surface rounded-md shadow-lg  ">
                <h1 className="text-2xl text-center">{title}</h1>
                {children}
            </div>
        </>
    )
}

export default AuthCard;