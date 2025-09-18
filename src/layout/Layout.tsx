import { Outlet } from "react-router-dom"
import Header from "../components/header/Header"
import Footer from "../components/footer/Footer"

const Layout = () => {
    return (
        <section className=" min-h-screen w-full " >

            <Header />
            <Outlet />
            <Footer />
        </section>
    )
}

export default Layout