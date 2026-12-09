
import useLoginStore from "../../store/LoginStore";
import NavbarAdmin from "../../components/NavbarAdmin";
import { useNavigate } from "react-router-dom";
import api from "../../api/Usersdata";
import { useEffect, useState } from "react";

const AdminDashboard = ({user}) => {
    
    const navigate = useNavigate();
    const [totaluser, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    
    
        useEffect(() => {
            const fetchData = async () => {
                try {
                    const res = await api.get("/auth/users");
                    
                    setUser(res.data.users);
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
    
    

    return (
        <div className="min-h-screen bg-gray-100">

            
            <NavbarAdmin />

           
            <main className="p-6 md:p-8">

                <div className="mb-8">

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Welcome back, {user?.username} 👋
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Here's what's happening with your store today.
                    </p>

                </div>


                {/* =========================
                    STATISTICS CARDS
                ========================== */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                    {/* Total Users */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Total Users
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                    {totaluser.length}
                                </h2>
                            </div>

                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-2xl">
                                👥
                            </div>

                        </div>

                        <p className="text-sm text-green-600 mt-4">
                            ↑ 12% from last month
                        </p>

                    </div>


                    {/* Total Products */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Total Products
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                    48
                                </h2>
                            </div>

                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-100 text-purple-600 text-2xl">
                                📦
                            </div>

                        </div>

                        <p className="text-sm text-green-600 mt-4">
                            ↑ 8% from last month
                        </p>

                    </div>


                    {/* Total Sales */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Total Sales
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                    Rs. 85,450
                                </h2>
                            </div>

                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-100 text-green-600 text-2xl">
                                💰
                            </div>

                        </div>

                        <p className="text-sm text-green-600 mt-4">
                            ↑ 18% from last month
                        </p>

                    </div>


                    {/* Orders */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Total Orders
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                    156
                                </h2>
                            </div>

                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600 text-2xl">
                                🛒
                            </div>

                        </div>

                        <p className="text-sm text-green-600 mt-4">
                            ↑ 10% from last month
                        </p>

                    </div>

                </div>


                {/* =========================
                    MAIN DASHBOARD CONTENT
                ========================== */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


                    {/* =========================
                        QUICK ACTIONS
                    ========================== */}
                    <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        <h2 className="text-xl font-bold text-gray-800 mb-5">
                            Quick Actions
                        </h2>

                        <div className="space-y-3">

                            <button onClick={() => navigate("/addproducts")}
                            className="w-full flex items-center gap-3 p-4 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition">

                                <span className="text-xl">
                                    ➕
                                </span>

                                <span className="font-medium">
                                    Add New Product
                                </span>

                            </button>


                            <button onClick={() => navigate("/logindetails")}
                            className="w-full flex items-center gap-3 p-4 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition">

                                <span className="text-xl">
                                    👥
                                </span>

                                <span className="font-medium">
                                    Manage Users
                                </span>

                            </button>


                            <button onClick={() => navigate("/viewsales")}
                            className="w-full flex items-center gap-3 p-4 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition">

                                <span className="text-xl">
                                    📊
                                </span>

                                <span className="font-medium">
                                    View Sales
                                </span>

                            </button>


                            <button className="w-full flex items-center gap-3 p-4 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 transition">

                                <span className="text-xl">
                                    📦
                                </span>

                                <span className="font-medium">
                                    Manage Products
                                </span>

                            </button>

                        </div>

                    </div>

                </div>



            </main>

        </div>
    );
};

export default AdminDashboard;

