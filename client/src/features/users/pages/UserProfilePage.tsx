import {Navigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Card from "../../../components/ui/Card.tsx";
import TextField from "../components/TextField.tsx";
import {useEffect, useState} from "react";
import type {UserReadOnly} from "../schema.ts";
import {getUser} from "../api.ts";
import {ApiError} from "../../../api/client.ts";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import Loading from "../../../components/ui/Loading.tsx";

const UserProfilePage = () => {

    const {uuid} = useParams();
    const {user : currentUser} = useAuth();
    const [user, setUser] = useState<UserReadOnly | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [notFound, setNotFound] = useState<boolean>(false)

    useEffect(() => {
        if(!uuid) return;
        setIsLoading(true)
        getUser(uuid)
            .then((data) => {
                setUser(data)
                setError(null)
            })
            .catch((e) => {
                if (e instanceof ApiError && e.status === 404) {
                    setNotFound(true)
                } else {
                    setError(e instanceof Error ? e.message : "Something went wrong");
                }
            })
            .finally(() => setIsLoading(false))
    },[uuid])

    if (notFound) return <PageNotFound />;

    if (error) return <p>{error}</p>;

    if (uuid === currentUser?.uuid ) return <Navigate to="/profile" replace />

    if (isLoading || user === null) return <Loading />;


    return(
        <>
            <div className="container mx-auto py-4 min-[400px]:py-24 flex justify-center ">
                <Card addClass="w-full max-w-sm flex flex-col items-center gap-6">
                    <h1 className="text-center text-2xl text-brand">User Details</h1>
                    <TextField
                        id="firstname"
                        label="Firstname"
                        value={user.firstname}
                        addClass="w-68"
                        disabled
                    />
                    <TextField
                        id="lastname"
                        label="Lastname"
                        value={user.lastname}
                        addClass="w-68"
                        disabled
                    />
                    <TextField
                        id="mobile"
                        label="Mobile"
                        value={user.phoneNumber ?? ""}
                        addClass="w-68"
                        disabled
                    />
                    <TextField
                        id="role"
                        label="Role"
                        value={user.role}
                        addClass="w-68"
                        disabled
                    />
                </Card>
            </div>
        </>
    )
}

export default UserProfilePage;