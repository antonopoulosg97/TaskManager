import Card from "../../../components/ui/Card.tsx";
import TextField from "../components/TextField.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import Button from "../../../components/ui/Button.tsx";
import {SquarePen, KeyRound, SavePen, X} from "lucide-react";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {profileFormSchema, type ProfileFormValues, type UserReadOnly} from "../schema.ts";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import {getUser, updateProfile} from "../api.ts";
import Loading from "../../../components/ui/Loading.tsx";
import PageError from "../../../components/ui/PageError.tsx";


const MyProfilePage = () => {
    const { user : currentUser } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setEditing] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [user, setUser] = useState<UserReadOnly | null>(null);
    const [error, setError] = useState<string | null>(null);


    const {
        register,
        handleSubmit,
        reset,
        setError: setFormError,
        formState: {errors, isDirty},
    } = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            firstname: "",
            lastname: "",
            phoneNumber:"",
        },
        disabled: !isEditing,
    });

    useEffect(() => {
        if (!currentUser) return
        setIsLoading(true);
        getUser(currentUser?.uuid)
            .then((data) => {
                setUser(data);
                reset({
                    firstname: data.firstname,
                    lastname: data.lastname,
                    phoneNumber: data.phoneNumber ?? "",
                });
                setError(null);
            })
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    },[currentUser, reset])

    if (error) return <PageError message={error}/>;

    if (isLoading || user === null) return <Loading />;

    const handleEdit = () => {
        setEditing(true);
    }
    const onSubmit = (data: ProfileFormValues) => {
        if (!isDirty) {
            setEditing(false);
            return;
        }
        updateProfile({...data, phoneNumber: data.phoneNumber || null})
        .then(() => {
            reset(data);
            setEditing(false);
        })
            .catch((e) => {
                setFormError("root", {message: e instanceof Error ? e.message : "Something went wrong"});
            })

    };
    const handleCancel = () => {
        reset();
        setEditing(false);
    }
    const handleChangePassword = () => {
        navigate("/profile/password");
    }


    return (
        <>
            <div className="container mx-auto  min-[400px]:py-14 flex justify-center">
                <Card addClass="w-full max-w-sm">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6" noValidate>
                        <h1 className="text-xl text-brand  ">Personal Details</h1>
                        <TextField
                            id="username"
                            label="Username"
                            value={user.username}
                            disabled addClass="w-68"/>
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
                            id="phone"
                            type="tel"
                            label="Mobile"
                            {...register("phoneNumber")}
                            error={errors.phoneNumber?.message}
                            addClass="w-68"
                        />
                        <TextField id="role" label="Role" value={user.role} disabled addClass="w-68" />
                        <TextField id="created_at" label="Created At" value={formatDate(user.createdAt)} disabled addClass="w-68" />

                        {errors.root && (
                            <p className="text-sm text-red-600 text-center">{errors.root.message}</p>
                        )}

                        {!isEditing ? (
                            <div className="space-x-4">
                                <Button label="Change Password" onClick={handleChangePassword} variant="edit" type="button" icon={<KeyRound size={16} />} />
                                <Button label="Edit" onClick={handleEdit} variant="edit" type="button" icon={<SquarePen size={16} />} />
                            </div>
                        ) : (
                            <div className="space-x-4">
                                <Button label="Save" variant="join" type="submit" icon={<SavePen size={16} />} />
                                <Button label="Cancel" onClick={handleCancel} variant="delete" type="button" icon={<X size={16} />} />
                            </div>
                        )
                        }
                    </form>
                </Card>
            </div>
        </>
    )
}

export default MyProfilePage;