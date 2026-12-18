import AuthCard from "../components/AuthCard.tsx";
import FormInput from "../../../components/ui/FormInput.tsx";
import Button from "../../../components/ui/Button.tsx";
import {Link} from "react-router";

const RegisterPage = () => {
    return (
        <>
            <div className="flex-1  flex items-start justify-center pt-16">
                <AuthCard title="Create your account">
                    <form  className="flex flex-col items-center gap-4 mt-4">
                        <FormInput id="username" label="Username" autoComplete="username" type="text"/>
                        <FormInput id="firstname" label="Firstname" autoComplete="given-name" type="text"/>
                        <FormInput id="lastname" label="Lastname" autoComplete="family-name" type="text"/>
                        <FormInput id="telephone" label="Telephone" autoComplete="tel" type="text"/>
                        <FormInput id="password" label="Password" autoComplete="current-password" type="password"/>
                        <FormInput id="confirm-password" label="Confirm Password" autoComplete="current-password" type="password"/>
                        <Button label="Sign up" type="submit" addClass="w-60"/>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-4">
                        Already have an account?{" "}
                        <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
                    </p>
                </AuthCard>

            </div>
        </>
    )
}

export default RegisterPage;