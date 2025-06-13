import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzerwa-f7fwevgrbjfehhb9.germanywestcentral-01.azurewebsites.net/api";

export const getAllUsers = async ( ) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }


        const response = await fetch(`${API_BASE_URL}/allUsers`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get All Users Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to create listing" };
        }

        return { success: true, users: result };
    } catch (error) {
        console.error("Error Get All Users:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};


export const deleteUser = async (userId) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/user/${userId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Delete User Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to delete user." };
        }

        return { success: true, message: "User deleted successfully." };
    } catch (error) {
        console.error("Error Deleting User:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};