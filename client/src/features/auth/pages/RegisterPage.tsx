import AuthCard from "../components/AuthCard.tsx";
import FormInput from "../../../components/ui/FormInput.tsx";
import Button from "../../../components/ui/Button.tsx";
import {Link, Navigate, useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {registerSchema, type RegisterValues} from "../../users/schema.ts";
import {useAuth} from "../hooks/useAuth.ts";
import {signUp} from "../api.ts";
import type {SignUp} from "../schema.ts";

const RegisterPage = () => {

    const navigate = useNavigate();
    const { user } = useAuth();
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors},
    } = useForm<RegisterValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            firstname: "",
            lastname: "",
            phoneNumber: "",
            password: "",
            confirmPassword: "",
        },
    });

    if (user !== null) return <Navigate to="/projects" replace />;

    const onSubmit = (data : RegisterValues) => {
        const body: SignUp = {
            username: data.username,
            password: data.password,
            firstname: data.firstname,
            lastname: data.lastname,
            phoneNumber: data.phoneNumber !== "" ? data.phoneNumber : null,
        }

        signUp(body)
            .then(() => navigate("/"))
            .catch((e) => {
                setError("root", {message: e instanceof Error ? e.message : "Something went wrong"})
            })

    };

    return (
        <>
            <div className="flex-1  flex items-center justify-center ">
                <AuthCard title="Create your account">
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-4 mt-4" noValidate>
                        <FormInput
                            id="username"
                            label="Username"
                            autoComplete="username"
                            type="text"
                            registration={register("username")}
                            error={errors.username?.message}
                        />
                        <FormInput
                            id="firstname"
                            label="Firstname"
                            autoComplete="given-name"
                            type="text"
                            registration={register("firstname")}
                            error={errors.firstname?.message}
                        />
                        <FormInput
                            id="lastname"
                            label="Lastname"
                            autoComplete="family-name"
                            type="text"
                            registration={register("lastname")}
                            error={errors.lastname?.message}
                        />
                        <FormInput
                            id="telephone"
                            label="Telephone"
                            autoComplete="tel"
                            type="tel"
                            registration={register("phoneNumber")}
                            error={errors.phoneNumber?.message}
                        />
                        <FormInput
                            id="password"
                            label="Password"
                            autoComplete="new-password"
                            type="password"
                            registration={register("password")}
                            error={errors.password?.message}
                        />
                        <FormInput
                            id="confirm-password"
                            label="Confirm Password"
                            autoComplete="new-password"
                            type="password"
                            registration={register("confirmPassword")}
                            error={errors.confirmPassword?.message}
                        />
                        {errors.root && (
                            <p className="text-sm text-red-600 text-center">{errors.root.message}</p>
                        )}
                        <Button label="Sign up" type="submit" addClass="w-60"/>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-4">
                        Already have an account?{" "}
                        <Link to="/" className="text-blue-600 hover:underline">Sign in</Link>
                    </p>
                </AuthCard>

            </div>
        </>
    )
}

export default RegisterPage;