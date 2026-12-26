import {type ReactNode, useEffect, useState} from "react";
import type {AuthUser} from "./schema.ts";
import {getToken, removeToken, saveToken} from "../../api/token.ts";
import {getUserFromToken} from "./authUser.ts";
import {AuthContext} from "./AuthContext.ts";
import {setOnUnauthorized} from "../../api/client.ts";

interface AuthProviderProps {
    children: ReactNode;
}

const AuthProvider = ({children} : AuthProviderProps) => {
    const [user, setUser] = useState<AuthUser | null>(() => {
        const token = getToken();
        return token ? getUserFromToken(token) : null;
    });

    const signIn = (token: string) => {
        saveToken(token);
        setUser(getUserFromToken(token));
    }
    const signOut = () => {
        removeToken();
        setUser(null);
    }
    useEffect(() => {
        setOnUnauthorized(signOut);
        return () => setOnUnauthorized(null);
    }, []);

    return (
        <AuthContext value={{user, signIn, signOut}}>
            {children}
        </AuthContext>
    )
}

export default AuthProvider;