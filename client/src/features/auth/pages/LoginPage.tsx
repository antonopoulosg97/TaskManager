import AuthCard from "../components/AuthCard.tsx";
import FormInput from "../../../components/ui/FormInput.tsx";
import Button from "../../../components/ui/Button.tsx";
import {Link, Navigate, useLocation} from "react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {loginSchema, type LoginValues} from "../../users/schema.ts";
import {login} from "../api.ts";
import {useAuth} from "../hooks/useAuth.ts";

const LoginPage = () => {

    const location = useLocation();
    const from = location.state?.from ?? "/projects";
    const { user, signIn } = useAuth();
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors},
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    if (user !== null) return <Navigate to={from} replace />;


    const onSubmit = (data: LoginValues) => {
        login(data)
            .then((result) => {
                signIn(result.token);
            })
            .catch((e) => {
                setError("root", {message: e instanceof Error ? e.message : "Something went wrong"})
            })
    };

    return (
        <>
            <div className="flex-1  flex items-center justify-center py-10">
                <AuthCard title="Welcome to TaskManager">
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
                            id="password"
                            label="Password"
                            autoComplete="current-password"
                            type="password"
                            registration={register("password")}
                            error={errors.password?.message}
                        />
                        {errors.root && (
                            <p className="text-sm text-red-600 text-center">{errors.root.message}</p>
                        )}
                        <Button label="Sign in" type="submit" addClass="w-60" />
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-4">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-blue-600 hover:underline">Sign up</Link>
                    </p>
                </AuthCard>
            </div>
        </>
    )
}
export default LoginPage;