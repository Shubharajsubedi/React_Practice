
import { create } from "zustand";

const useLoginStore = create((set) => ({
    user: null,
    isAuthenticated: false,

    login: (userData) => {
        set({
            user: userData,
            isAuthenticated: true
        });
    },

    updateUser: (userData) => {
        set({
            user: userData,
            isAuthenticated: true
        });
    },

    logout: () => {
        set({
            user: null,
            isAuthenticated: false
        });
    }
}));

export default useLoginStore;
