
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
import { useEffect, useState } from "react";
import api from "./api/Usersdata.js";
import ViewLoginDetails from "./users/admin/ViewLoginDetails.jsx";
import AddProducts from "./users/admin/AddProducts.jsx";
import GetProducts from "./users/admin/GetProducts.jsx";
import AddtoCart from "./users/customer/AddtoCart.jsx";
import About from "./components/About.jsx";
import Contactus from "./components/Contactus.jsx";


const App = () => {
     const [user, setUser] = useState(null);
        const [loading, setLoading] = useState(true);
    
        useEffect(() => {
            const fetchData = async () => {
                try {
                    const res = await api.get("/auth/getme");
                    
                    setUser(res.data.user);
                } catch (error) {
                    console.log("Error while loading profile data:", error);
                } finally {
                    setLoading(false);
                }
            };
    
            fetchData();
        }, []);
    
        if (loading) {
            return <p>Loading profile...</p>;
        }
    
        if (!user) {
            return <p>Unable to load profile. Please log in again.</p>;
        }
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/home" element={<Home user={user}/>} />
                <Route path="/aboutus" element = {<About/>}/>
                <Route path="/contactus" element = {<Contactus/>}/>
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/customer" element = {<CustomerDashboard/>}/>
                <Route path="/setting" element = {<Setting/>}/>
                <Route path="/forgot-password" element = {<ForgotPassword/>}/>
                <Route path="/reset-password/:token" element = {<ResetPassword/>}/>


                <Route path="/admin" element ={<AdminDashboard user = {user} />}/>
                <Route path="/viewlogindetails" element = {<ViewLoginDetails user={user} setUser={setUser}/>}/>
                <Route path="/addproducts" element= {<AddProducts/>}/>
                <Route path="/getproducts" element = {<GetProducts/>}/>
                <Route path="/carts" element = {<AddtoCart/>}/>

            </Routes>
        </Router>
    );
};

export default App;
