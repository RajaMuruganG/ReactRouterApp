import { Link, Outlet } from "react-router-dom"

const UserLayout = () => {

    return (
        <div>
            <nav>
                <Link to="/" >Home</Link>
                <Link to="/about">About</Link>
                <Link to={`/user/1`}>User</Link>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default UserLayout;