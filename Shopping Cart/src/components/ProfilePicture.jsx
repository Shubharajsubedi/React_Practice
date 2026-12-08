
import { useState } from "react";
import NavbarForPages from "./NavbarForPages";
import useProfileStore from "../store/ProfilePictureStore";


const Profile = () => {
    const {
        profilePicture,
        setProfilePicture,
        removeProfilePicture
    } = useProfileStore();

    const [preview, setPreview] = useState("");
    const [message, setMessage] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setMessage("Only JPG, PNG and WebP images are allowed.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setMessage("Image must be smaller than 2MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setPreview(reader.result);
            setMessage("");
        };

        reader.readAsDataURL(file);
    };

    const handleSave = () => {
        if (!preview) {
            setMessage("Please select an image first.");
            return;
        }

        try {
            setProfilePicture(preview);
            setPreview("");
            setMessage("Profile picture saved successfully!");
        } catch (error) {
            setMessage("Unable to save profile picture.",error);
        }
    };

    const handleRemove = () => {
        removeProfilePicture();
        setPreview("");
        setMessage("Profile picture removed.");
    };

    return (
        <>     

                <div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 shadow-md">

                    <h1 className="mb-6 text-2xl font-bold">
                        My Profile
                    </h1>

                    <div className="flex flex-col items-center gap-4">

                        {preview || profilePicture ? (
                            <img
                                src={preview || profilePicture}
                                alt="Profile"
                                className="h-32 w-32 rounded-full border-4 border-blue-100 object-cover"
                            />
                        ) : (
                            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gray-200 text-gray-500">
                                No Image
                            </div>
                        )}

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                        />

                        {preview && (
                            <button
                                onClick={handleSave}
                                className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                            >
                                Save Picture
                            </button>
                        )}

                        {profilePicture && !preview && (
                            <button
                                onClick={handleRemove}
                                className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
                            >
                                Remove Picture
                            </button>
                        )}

                        {message && (
                            <p className="text-sm text-gray-600">
                                {message}
                            </p>
                        )}

                    </div>
                </div>
           
        </>
    );
};

export default Profile;
