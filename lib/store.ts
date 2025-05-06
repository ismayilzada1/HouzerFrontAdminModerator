import { create } from "zustand";
import { persist } from "zustand/middleware";

const EXPIRATION_TIME = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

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
        (set, get) => ({
            user: null,
            role: "admin", // FOR TESTING ONLY
            tokenAdmin: null,
            setUser: (userData) => {
                const expirationTimestamp = new Date().getTime() + EXPIRATION_TIME;
                localStorage.setItem("tokenExpiration", expirationTimestamp.toString());
                set({ user: userData });
            },
            setRole: (roleData) => set({ role: roleData }),
            setToken: (token) => {
                const expirationTimestamp = new Date().getTime() + EXPIRATION_TIME;
                localStorage.setItem("tokenExpiration", expirationTimestamp.toString());
                set({ tokenAdmin: token });
            },
            logout: () => {
                localStorage.removeItem("tokenExpiration");
                set({ user: null, tokenAdmin: null });
            },
        }),
        {
            name: "auth-admin-storage",
            storage: {
                getItem: (key) => {
                    // Get the token expiration time
                    const expirationTimestamp = localStorage.getItem("tokenExpiration");
                    const currentTime = new Date().getTime();

                    // If the token has expired, clear the localStorage and return null
                    if (expirationTimestamp && currentTime > Number(expirationTimestamp)) {
                        localStorage.removeItem(key);
                        localStorage.removeItem("tokenExpiration");
                        return null;
                    }

                    // Otherwise, return the stored value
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
