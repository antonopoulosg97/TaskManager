import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface FormInputProps {
    id: string;
    label: string;
    autoComplete: string;
    type: string;
    registration?: UseFormRegisterReturn;
    error?: string;
}


const FormInput = ({id, label, autoComplete, type, registration, error} : FormInputProps) => {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    const togglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <>
            <div className="w-60">
                <div className="relative">
                    <input
                        id={id}
                        type={inputType}
                        autoComplete={autoComplete}
                        placeholder=" "
                        name={registration?.name}
                        onChange={registration?.onChange}
                        onBlur={registration?.onBlur}
                        ref={registration?.ref}
                        aria-invalid={!!error}
                        className={`peer w-full border rounded px-3 pt-5 pb-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${isPassword ? "pr-10" : ""} ${error ? "border-red-500" : "border-gray-300"}`}
                    />
                    <label
                        htmlFor={id}
                        className="absolute left-3 top-1 text-xs text-gray-500 transition-all
                       peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
                       peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-500"
                    >
                        {label}
                    </label>
                    {isPassword && (
                        <button
                            type="button"
                            onClick={togglePassword}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    )}
                </div>
                {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
            </div>
        </>
    )
}

export default FormInput;