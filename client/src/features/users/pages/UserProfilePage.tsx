import {Navigate, useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Card from "../../../components/ui/Card.tsx";
import TextField from "../components/TextField.tsx";
import {useEffect, useState} from "react";
import {adminUserFormSchema, type AdminUserFormValues, ROLE_IDS, type UserReadOnly} from "../schema.ts";
import {adminUpdateProfile, deleteUser, getUser} from "../api.ts";
import {ApiError} from "../../../api/client.ts";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import Loading from "../../../components/ui/Loading.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {formatDate} from "../../../utils/formatDate.ts";
import Button from "../../../components/ui/Button.tsx";
import {SavePen, SquarePen, Trash, X} from "lucide-react";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.tsx";
import PageError from "../../../components/ui/PageError.tsx";

const UserProfilePage = () => {

    const {uuid} = useParams();
    const {user : currentUser} = useAuth();
    const [user, setUser] = useState<UserReadOnly | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [notFound, setNotFound] = useState<boolean>(false)
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState<boolean>(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false)

    const {
        register,
        handleSubmit,
        reset,
        setError: setFormError,
        formState: {errors, isDirty},
    } = useForm<AdminUserFormValues>({
        resolver: zodResolver(adminUserFormSchema),
        defaultValues: {
            firstname: "",
            lastname: "",
            phoneNumber: "",
            role: "",
        },
        disabled: !isEditing,
    });

    useEffect(() => {
        if(!uuid) return;
        setIsLoading(true)
        getUser(uuid)
            .then((data) => {
                setUser(data)
                reset({
                    firstname: data.firstname,
                    lastname: data.lastname,
                    phoneNumber: data.phoneNumber ?? "",
                    role: data.role,
                });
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
    },[uuid, reset])

    if (notFound) return <PageNotFound />;

    if (error) return <PageError message={error}/>;

    if (uuid === currentUser?.uuid ) return <Navigate to="/profile" replace />

    if (isLoading || user === null) return <Loading />;

    const canManageUsers = currentUser?.capabilities.includes("MANAGE_USERS") ?? false;

    const onSubmit = (data: AdminUserFormValues) => {
        if (!isDirty){
            setIsEditing(false)
            return;
        }
        const body = {
            firstname: data.firstname,
            lastname: data.lastname,
            phoneNumber: data.phoneNumber !== "" ? data.phoneNumber : null,
            roleId: ROLE_IDS[data.role],
        }
        adminUpdateProfile(user.uuid, body)
            .then(() => {
                reset(data)
                setIsEditing(false)
            })
            .catch((e) => {
                setFormError("root", {message: e instanceof Error ? e.message : "Something went wrong"});
            })
    }

    const handleCancel = () => {
        reset();
        setIsEditing(false)
    }

    const handleConfirmDelete = () => {
        deleteUser(user.uuid)
            .then(() => navigate("/users"))
            .catch((e) => {
                setIsDeleteOpen(false);
                setFormError("root", {message: e instanceof Error ? e.message : "Something went wrong"});
            })
    }

    return(
        <>
            <div className="container mx-auto py-4 min-[400px]:py-24 flex justify-center ">
                <Card addClass="w-full max-w-sm flex flex-col items-center gap-6">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6" noValidate>
                    <h1 className="text-center text-2xl text-brand">User Details</h1>
                    {canManageUsers && (
                        <TextField
                            id="username"
                            label="Username"
                            value={user.username}
                            disabled
                            addClass="w-68" />
                    )}
                        <TextField
                            id="firstname"
                            label="Firstname"
                            {...register("firstname")}
                            error={errors.firstname?.message}
                            addClass="w-68"
                        />
                        <TextField
                            id="lastname"
                            label="Lastname"
                            {...register("lastname")}
                            error={errors.lastname?.message}
                            addClass="w-68"
                        />
                        <TextField
                            id="mobile"
                            type="tel"
                            label="Mobile"
                            {...register("phoneNumber")}
                            error={errors.phoneNumber?.message}
                            addClass="w-68"
                        />
                    <div className="flex flex-col gap-1 w-68">
                        <label htmlFor="role" className="text-sm text-gray-600">Role</label>
                        <select
                            id="role"
                            {...register("role")}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:text-gray-500 disabled:appearance-none"
                        >
                            {Object.keys(ROLE_IDS).map((role) => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                    </div>

                    {canManageUsers && (
                        <TextField id="created_at" label="Created At" value={formatDate(user.createdAt)} disabled addClass="w-68" />
                    )}

                    {errors.root && (
                        <p className="text-sm text-red-600 text-center">{errors.root.message}</p>
                    )}
                        {canManageUsers && (
                            !isEditing ? (
                                <div key="view" className="space-x-4">
                                    <Button label="Edit" onClick={() => setIsEditing(true)} variant="edit" type="button" icon={<SquarePen size={16} />} />
                                    <Button label="Delete" onClick={() => setIsDeleteOpen(true)} variant="delete" type="button" icon={<Trash size={16} />} />
                                </div>
                            ) : (
                                <div key="edit" className="space-x-4">
                                    <Button label="Save" variant="join" type="submit" icon={<SavePen size={16} />} />
                                    <Button label="Cancel" onClick={handleCancel} variant="delete" type="button" icon={<X size={16} />} />
                                </div>
                            )
                        )}
                </form>
                </Card>
            </div>
            {isDeleteOpen && <ConfirmDialog
                onCancel={() => setIsDeleteOpen(false)}
                onConfirm={handleConfirmDelete}
                message="Are you sure you want to delete this user?"
                confirmLabel="Delete"
            />}
        </>
    )
}

export default UserProfilePage;