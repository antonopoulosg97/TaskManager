interface TextFieldProps {
    id: string;
    label: string;
    type?: string;
    autoComplete?: string;
    value: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    addClass?: string;
}

const TextField = ({ id, label, type = "text", autoComplete, value, onValueChange, disabled = false ,addClass = ""}: TextFieldProps) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="text-sm text-gray-600">
                {label}
            </label>
            <input
                id={id}
                type={type}
                autoComplete={autoComplete}
                value={value}
                onChange={(e) => onValueChange?.(e.target.value)}
                disabled={disabled}
                className={"border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:text-gray-500 " + addClass}
            />
        </div>
    );
};

export default TextField;