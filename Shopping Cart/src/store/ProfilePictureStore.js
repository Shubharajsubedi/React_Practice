
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useProfileStore = create(
    persist(
        (set) => ({
            profilePicture: null,

            setProfilePicture: (image) => {
                set({ profilePicture: image });
            },

            removeProfilePicture: () => {
                set({ profilePicture: null });
            }
        }),
        {
            name: "profile-storage"
        }
    )
);

export default useProfileStore;
