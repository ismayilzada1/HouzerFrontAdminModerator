import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzer-g2h3hcdhhddwe9ha.westeurope-01.azurewebsites.net/api";

export const getAllAgencies = async ( ) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }


        const response = await fetch(`${API_BASE_URL}/getCompanyByStatus/pending`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get Pending Agencies Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to create listing" };
        }

        return { success: true, listing: result };
    } catch (error) {
        console.error("Error Get Pending Agencies:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};
