
import React, { useEffect, useState } from "react";
import api from "../api/Usersdata";
import ProfilePicture from "../components/ProfilePicture";
import ForgotPassword from "./ForgotPassword";
import NavbarForPages from "../components/NavbarForPages";

const Setting = () => {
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

        <>
        <NavbarForPages/>
            <div className="max-w-2xl mx-auto p-6 space-y-6">

                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-2xl font-bold mb-5">
                        Account Settings
                    </h2>
                </div>
                    <ProfilePicture />

                    <div className="space-y-3 mt-5">
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Role:</strong> {user.role}</p>
                        <p>
                            <strong>Joined:</strong>{" "}
                            {user.created_at}
                        </p>
                    </div>
                

                <div className="bg-white shadow rounded-xl p-6">
                    <ForgotPassword />
                </div>

            </div></>
    );
};

export default Setting;
