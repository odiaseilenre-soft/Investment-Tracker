import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { register } from "../../services/auth.js";
import NavBar from "../../components/NavBar.jsx";
import Footer from "../../components/Footer.jsx";

const Register = () => {
 const [formData, setFormData] = useState({
  firstName: "",
  lastName: "",
  userName: "",
  email: "",
  password: "",
  confirmPassword: ""
});

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Password do not match");
      return;
    }
    setLoading(true);

    try {
      const { confirmPassword, ...registrationdata } = formData;

      const response = await register(registrationdata);

      toast.success(response.message);

      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.message || 
        error.message || 
        "Registration failed"
      );
    } finally {
        setLoading(false);
    }
  }
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex grow bg-orange-50 px-4 pt-20 pb-10">

        <div className="w-full max-w-3xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl text-blue-950 font-bold mb-3">
              Create Your Account
            </h2>

            <p className="text-gray-600 text-lg">
              Join our growing community and start tracking your investments.
            </p>
          </div>

          {/* Registration Form */}
          <form className="bg-white shadow-lg rounded-2xl p-6 md:p-10"
          onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* First Name */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  First Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your first name"
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  Last Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your last name"
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Choose a username"
                  required
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  autoComplete="username"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create a password"
                  required
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-blue-950 font-semibold mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  required
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

            </div>
            {error && (
                <p className="text-red-600 text-sm mt-4 text-center">
                    {error}
                </p>
            )}

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg mt-8 transition duration-300"
            >
              {loading ? "Wait! Creating New User" : "Create Account" }
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-600 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-orange-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>

          </form>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Register;
