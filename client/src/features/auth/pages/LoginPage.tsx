import AuthCard from "../components/AuthCard.tsx";
import FormInput from "../../../components/ui/FormInput.tsx";
import Button from "../../../components/ui/Button.tsx";
import {Link} from "react-router";

const LoginPage = () => {
    return (
        <>
            <div className="flex-1  flex items-center justify-center py-10">
                <AuthCard title="Welcome to TaskManager">
                        <form  className="flex flex-col items-center gap-4 mt-4">
                            <FormInput id="username" label="Username" autoComplete="username" type="text"/>
                            <FormInput id="password" label="Password" autoComplete="current-password" type="password"/>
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