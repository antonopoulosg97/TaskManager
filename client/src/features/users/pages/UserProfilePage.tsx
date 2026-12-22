import {Navigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import {MOCK_USER, MOCK_USERS} from "../mockUser.ts";
import Card from "../../../components/ui/Card.tsx";
import TextField from "../components/TextField.tsx";

const UserProfilePage = () => {

    const {uuid} = useParams();

    const user = MOCK_USERS.find((u) => u.uuid === uuid);

    if (!user) return <PageNotFound />;

    if (user.uuid === MOCK_USER.uuid) return <Navigate to="/profile" replace />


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