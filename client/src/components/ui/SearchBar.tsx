import {Search} from "lucide-react";

interface SearchBarProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    addClass?: string;
}

const SearchBar = ({id, value, onChange, placeholder, addClass = ""} : SearchBarProps) => {

    return(
        <>
            <div className={`relative w-full ${addClass}`}>
                <label htmlFor={id} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
                    <Search size={16} />
                </label>
                <input
                    id={id}
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    className="w-full border border-gray-300 rounded-full bg-white pl-9 pr-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>
        </>
        )

}
export default SearchBar;