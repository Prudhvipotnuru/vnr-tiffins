import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen pb-20 md:pb-0">
                <Outlet />
            </main>
        </>
    )
}

export default Layout
