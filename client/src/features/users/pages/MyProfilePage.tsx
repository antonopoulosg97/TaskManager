import Card from "../../../components/ui/Card.tsx";
import {MOCK_USER} from "../mockUser.ts";
import TextField from "../components/TextField.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import Button from "../../../components/ui/Button.tsx";
import {SquarePen, KeyRound, SavePen, X} from "lucide-react";
import {useState} from "react";
import {useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {profileFormSchema, type ProfileFormValues} from "../schema.ts";


const MyProfilePage = () => {

    const navigate = useNavigate();
    const [isEditing, setEditing] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            firstname: MOCK_USER.firstname,
            lastname: MOCK_USER.lastname,
            phoneNumber: MOCK_USER.phoneNumber ?? "",
        },
        disabled: !isEditing,
    });

    const handleEdit = () => {
        setEditing(true);
    }
    const onSubmit = (data: ProfileFormValues) => {
        reset(data);
        setEditing(false);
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
                            value={MOCK_USER.username}
                            disabled addClass="w-68"/>
                        <TextField
                            id="firstname"
                            label="Firstname"
                            registration={register("firstname")}
                            error={errors.firstname?.message}
                            addClass="w-68"
                        />
                        <TextField
                            id="lastname"
                            label="Lastname"
                            registration={register("lastname")}
                            error={errors.lastname?.message}
                            addClass="w-68"
                        />
                        <TextField
                            id="phone"
                            type="tel"
                            label="Mobile"
                            registration={register("phoneNumber")}
                            error={errors.phoneNumber?.message}
                            addClass="w-68"
                        />
                        <TextField id="role" label="Role" value={MOCK_USER.role} disabled addClass="w-68" />
                        <TextField id="created_at" label="Created At" value={formatDate(MOCK_USER.createdAt)} disabled addClass="w-68" />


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