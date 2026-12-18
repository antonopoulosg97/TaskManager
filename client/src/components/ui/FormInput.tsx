interface FormInputProps {
    id: string;
    label: string;
    autoComplete: string;
    type: string;
}


const FormInput = ({id, label, autoComplete, type} : FormInputProps) => {

    return (
        <>
            <div className="relative w-60">
                <input
                    id={id}
                    type={type}
                    autoComplete={autoComplete}
                    placeholder=" "
                    className="peer w-full border border-gray-300 rounded px-3 pt-5 pb-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <label
                    htmlFor={id}
                    className="absolute left-3 top-1 text-xs text-gray-500 transition-all
                   peer-placeholder-shown:top-3 peer-placeholder-shown:text-base
                   peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-500"
                >
                    {label}
                </label>
            </div>
        </>
    )
}

export default FormInput;