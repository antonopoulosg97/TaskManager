import type {AuthUser} from "./schema.ts";
import {createContext} from "react";

    type AuthContextValue = {
        user: AuthUser | null;
        signIn: (token: string) => void;
        signOut: () => void;
    }

    export const AuthContext = createContext<AuthContextValue | null>(null)