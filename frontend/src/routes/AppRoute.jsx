import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Dashboard from "../pages/protected/Dashboard.jsx";
import Investment from "../pages/protected/Investment.jsx";
import Transaction from "../pages/protected/Transaction.jsx";
import PriceUpdate from "../pages/protected/PriceUpdate.jsx";
import Settings from "../pages/protected/Settings.jsx";

import Home from "../pages/public/Home.jsx";
import Contact from "../pages/public/Contact.jsx";
import About from "../pages/public/About.jsx";
import Portfolio from "../pages/protected/Portfolio.jsx";

import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";

const AppRoute = () => {
    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />

            {/* Auth routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard Layout */}
            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="/dashboard/investments" element={<Investment />} />
                <Route path="/dashboard/transaction" element={<Transaction />} />
                <Route path="/dashboard/portfolio" element={<Portfolio />} />
                <Route path="/dashboard/price-update" element={<PriceUpdate />} />
                <Route path="/dashboard/setting" element={<Settings />} />
            </Route>

        </Routes>
    );
};

export default AppRoute;
