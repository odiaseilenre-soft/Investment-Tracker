import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import NavBar from "../../components/NavBar.jsx";
import { loginUser } from "../../services/auth.js";
import { useAuth } from "../../context/useAuth.js";
import Footer from "../../components/Footer.jsx";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('')

    const [formData, setFormData] = useState({
        identifier: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

         setLoading(true);
        setError("");

      try {
        const response = await loginUser(formData);

        login(response.user, response.accessToken);
        navigate('/');
      } catch (error) {
            setError(error.reesponse?.data.message || error.message || "Login failed");
      } finally {
        setLoading(false);
      }
    }

    return (
        <>
            <NavBar />

            <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20 px-4">

                <form className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg"
                onSubmit={handleSubmit}
                >

                    <h1 className="text-3xl font-bold text-blue-950 text-center mb-8">
                        Welcome Back
                    </h1>

                    <div className="mb-5">
                        <label className="block text-blue-950 font-semibold mb-2">
                            Email or Username
                        </label>

                        <input
                            type="text"
                            name="identifier"
                            value={formData.identifier}
                            placeholder="Enter your email or username"
                            className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-blue-950 font-semibold mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                            onChange={handleChange}
                        />
                        {error && (
                        <p className="text-red-600 text-sm mb-4">
                            {error}
                        </p>
)}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-orange-500 text-blue-950 font-bold py-3 rounded-xl hover:bg-orange-600 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                    <p className="pt-4 text-blue-950">
                        Don't have an account yet? 
                        <Link
                        to='/register'
                        className="text-orange-600 hover:underline font-semibold"> Register Now</Link>
                    </p>

                </form>
            </div>
            <Footer />
        </>
    );
};

export default Login;