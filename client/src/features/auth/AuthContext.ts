import type {AuthUser} from "./schema.ts";
import {createContext} from "react";

type AuthContextValue = {
    user: AuthUser | null;
    hasLoggedOut: boolean;
    signIn: (token: string) => void;
    logout: () => void;
}

    export const AuthContext = createContext<AuthContextValue | null>(null)