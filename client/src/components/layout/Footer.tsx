const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <>
        <footer className="bg-brand text-white">
            <div className="container mx-auto px-4 py-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                <p>&copy; {currentYear} TaskManager. All rights reserved.</p>
                <p>Created by <a href="https://github.com/antonopoulosg97">George Antonopoulos</a></p>
        </div>
        </footer>

        </>
    )
}

export default Footer;