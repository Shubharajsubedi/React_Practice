
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Home from "./components/Home.jsx";
import CustomerDashboard from "./users/customer/CustomerDashboard.jsx";
import Setting from "./pages/Setting.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import AdminDashboard from "./users/admin/AdminDashboard.jsx";

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/home" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/customer" element = {<CustomerDashboard/>}/>
                <Route path="/setting" element = {<Setting/>}/>
                <Route path="/forgot-password" element = {<ForgotPassword/>}/>
                <Route path="/reset-password/:token" element = {<ResetPassword/>}/>
                <Route path="/admin" element ={<AdminDashboard/>}/>
            </Routes>
        </Router>
    );
};

export default App;
