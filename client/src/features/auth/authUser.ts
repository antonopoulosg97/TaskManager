import {type AuthUser, tokenClaimsSchema} from "./schema.ts";
import {jwtDecode} from "jwt-decode";

export const  getUserFromToken= (token: string) : AuthUser | null => {
    try{
        const claims  = tokenClaimsSchema.parse(jwtDecode(token));

        if (claims.exp * 1000 < Date.now()) return null;

        return {
            uuid: claims.sub,
            username: claims.unique_name,
            role: claims.role,
            capabilities: claims.capability
        }
    } catch{
        return null;
    }

}