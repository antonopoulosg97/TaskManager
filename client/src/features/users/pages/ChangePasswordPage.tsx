import Card from "../../../components/ui/Card.tsx";
import FormInput from "../../../components/ui/FormInput.tsx";
import Button from "../../../components/ui/Button.tsx";
import {SavePen, X} from "lucide-react";
import {useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {changePasswordSchema, type ChangePasswordValues} from "../schema.ts";
import {updatePassword} from "../api.ts";


const ChangePasswordPage = () => {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setError,
        formState: {errors},
    } = useForm<ChangePasswordValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const onSubmit = (data : ChangePasswordValues) => {
        updatePassword(data)
            .then(() => navigate("/profile") )
            .catch((e) => {
                setError("root", {message: e instanceof Error ? e.message : "Something went wrong"});
            })
    };

    const handleCancel = () => {
        navigate("/profile");
    };

    return (
        <>
            <div className="container mx-auto  min-[400px]:py-14 flex justify-center">
                <Card addClass="w-full max-w-sm">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6" noValidate>
                        <h1 className="text-xl text-brand">Change Password</h1>
                        <FormInput
                            id="old-password"
                            label="Current Password"
                            autoComplete="current-password"
                            type="password"
                            registration={register("oldPassword")}
                            error={errors.oldPassword?.message}
                        />
                        <FormInput
                            id="new-password"
                            label="New Password"
                            autoComplete="new-password"
                            type="password"
                            registration={register("newPassword")}
                            error={errors.newPassword?.message}
                        />
                        <FormInput
                            id="confirm-password"
                            label="Confirm New Password"
                            autoComplete="new-password"
                            type="password"
                            registration={register("confirmPassword")}
                            error={errors.confirmPassword?.message}
                        />
                        {errors.root && (
                            <p className="text-sm text-red-600 text-center">{errors.root.message}</p>
                        )}
                        <div className="space-x-4">
                            <Button label="Save" variant="join" type="submit" icon={<SavePen size={16} />} />
                            <Button label="Cancel" onClick={handleCancel} variant="delete" type="button" icon={<X size={16} />} />
                        </div>
                    </form>
                </Card>
            </div>
        </>
    )
}

export default ChangePasswordPage;