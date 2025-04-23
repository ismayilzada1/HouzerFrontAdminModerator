import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
    user: any;
    role: string | null;
    tokenAdmin: string | null;
    setUser: (userData: any) => void;
    setRole: (roleData: string | null) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
};

const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            role: "admin",          // FOR TESTING ONLY
            tokenAdmin: null,
            setUser: (userData) => set({ user: userData }),
            setRole: (roleData) => set({ role: roleData }),
            setToken: (token) => set({ tokenAdmin: token }),
            logout: () => set({ user: null, tokenAdmin: null }),
        }),
        {
            name: "auth-admin-storage",
            storage: {
                getItem: (key) => {
                    const storedValue = localStorage.getItem(key);
                    return storedValue ? JSON.parse(storedValue) : null;
                },
                setItem: (key, value) => {
                    localStorage.setItem(key, JSON.stringify(value));
                },
                removeItem: (key) => {
                    localStorage.removeItem(key);
                },
            },
        }
    )
);


export default useAuthStore;