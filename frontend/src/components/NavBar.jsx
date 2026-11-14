
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

const NavBar = () => {
    const { isAuthenticated, logoutUser, user, loading } = useAuth();
    const navigate = useNavigate();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
    ];

    const linkStyle = ({ isActive }) =>
        `flex items-center text-blue-950 font-semibold text-base
        px-5 py-2.5 rounded-xl transition-all duration-200
        ${
            isActive
                ? "bg-orange-950 text-white shadow-md"
                : "hover:bg-white hover:shadow-sm"
        }`;

    const handleLogout = async () => {
        try {
            await logoutUser();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full h-20 z-50 flex justify-between items-center bg-orange-500 px-6 shadow-md">

            {/* Brand */}
            <h1 className="text-blue-950 text-2xl font-bold">
                Investment Tracker
            </h1>

            {/* Main Navigation */}
            <nav className="flex items-center gap-3">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={linkStyle}
                    >
                        {link.name}
                    </NavLink>
                ))}
            </nav>

            {/* Authentication Section */}
            {!loading && (
                isAuthenticated ? (
                    <div className="flex items-center gap-4">

                        <NavLink
                            to="/dashboard"
                            className="px-5 py-2.5 rounded-xl bg-orange-950
                            text-white font-semibold hover:bg-blue-950
                            transition-all duration-200"
                        >
                            Dashboard
                        </NavLink>

                        <p className="text-blue-950 font-semibold">
                            Welcome back! {user?.firstName}
                        </p>

                        <button
                            onClick={handleLogout}
                            className="px-5 py-2.5 rounded-xl bg-orange-950
                            text-white font-semibold hover:bg-blue-950
                            transition-all duration-200"
                        >
                            Logout
                        </button>

                    </div>
                ) : (
                    <div className="flex items-center gap-3">

                        <NavLink
                            to="/register"
                            className="px-5 py-2.5 rounded-xl bg-orange-950
                            text-white font-semibold hover:bg-blue-950
                            transition-all duration-200"
                        >
                            Register
                        </NavLink>

                        <NavLink
                            to="/login"
                            className="px-5 py-2.5 rounded-xl text-blue-950
                            font-semibold border-2 border-blue-950
                            hover:bg-white transition-all duration-200"
                        >
                            Login
                        </NavLink>

                    </div>
                )
            )}
        </header>
    );
};

export default NavBar;
