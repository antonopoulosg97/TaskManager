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
    const [hasLoggedOut, setHasLoggedOut] = useState<boolean>(false);

    const signIn = (token: string) => {
        saveToken(token);
        setUser(getUserFromToken(token));
        setHasLoggedOut(false);
    }
    const clearSession  = () => {
        removeToken();
        setUser(null);
    }

    const logout = () => {
        clearSession ();
        setHasLoggedOut(true);
    }
    useEffect(() => {
        setOnUnauthorized(clearSession );
        return () => setOnUnauthorized(null);
    }, []);

    return (
        <AuthContext value={{user, hasLoggedOut, signIn, logout}}>
            {children}
        </AuthContext>
    )
}

export default AuthProvider;