import Header from "./Header.tsx";
import Footer from "./Footer.tsx";

interface LayoutProps {
    children: React.ReactNode
}


const Layout = ({children} : LayoutProps) => {

    return (
        <>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1 flex flex-col bg-brand-secondary pt-16">{children}</main>
                <Footer />
            </div>
        </>
    )
}

export default Layout;