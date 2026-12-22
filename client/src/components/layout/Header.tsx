import {useEffect, useRef, useState} from "react";
import {Link} from "react-router";
import {MOCK_USER} from "../../features/users/mockUser.ts";

const Header = () => {

    const [isOpen, setIsOpen] = useState(false);

    const menuRef = useRef<HTMLElement>(null);

    const user = MOCK_USER;
    const initial = user.firstname[0].toUpperCase();

    const isLoggedIn = true;

    const toggleOpen = () => {
        setIsOpen(prev => !prev);
    }

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);



    return (
        <>
            <header className="bg-brand fixed shadow-md w-full z-50">
               <div className="container mx-auto px-4 h-16  flex items-center justify-between">
                   <nav className="flex gap-4 text-white  font-bold text-xl ">
                       <Link to="/projects" className="text-white ">TaskManager</Link>
                   </nav>
                   <nav ref={menuRef} className="relative flex gap-4 text-white font-medium">

                       {isLoggedIn ? (

                               <div className="flex items-center gap-3">
                                   <span>{user.role}</span>
                                   <button className="flex items-center justify-center w-10 h-10 rounded-full cursor-pointer bg-brand-secondary text-brand text-xl"
                                           onClick={toggleOpen}
                                   >
                                       {initial}
                                   </button>
                               </div>)
                       :
                       (<div className="flex items-center gap-4 text-white font-medium">
                           <Link to="/" className="hover:underline underline-offset-2">Sign in</Link>
                           <span>/</span>
                           <Link to="/register" className="hover:underline underline-offset-2">Sign up</Link>
                       </div>)}
                       {isOpen && (
                       <div className="absolute right-0 top-full mt-2 w-20 bg-white text-gray-800 shadow-md rounded-md">
                           <Link to="/profile" className="block text-center py-2 hover:bg-gray-100">Profile</Link>
                           <button className="block w-full text-center py-2 hover:bg-gray-100">Logout</button>
                       </div>
                       )}
                   </nav>
               </div>
            </header>
        </>
    )
}

export default Header;