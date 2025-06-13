import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzerwa-f7fwevgrbjfehhb9.germanywestcentral-01.azurewebsites.net/api";

export const createModerator = async (moderatorData ) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        console.log(moderatorData);

        const response = await fetch(`${API_BASE_URL}/moderators`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(moderatorData)
        });

        const result = await response.json();
        console.log("Create moderator Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to create listing" };
        }

        return { success: true, listing: result };
    } catch (error) {
        console.error("Error creating listing:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const getAllModerators = async () => {
    try {
        const token = useAuthStore.getState().tokenAdmin;


        console.log(token);
        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }
        console.log(2);

        const response = await fetch(`${API_BASE_URL}/moderators`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        console.log(3);
        const result = await response.json();
        console.log("Get All Moderators Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to Get All Moderators" };
        }

        return { success: true, moderators: result };
    } catch (error) {
        console.error("Error Get All Moderators:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const deleteModerator = async (moderatorId) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/moderators/${moderatorId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        let result = {};

        if (
            response.headers.get("content-length") !== "0" &&
            response.headers.get("content-type")?.includes("application/json")
        ) {
            result = await response.json();
        }

        if (!response.ok) {
            return { success: false, message: result?.message || "Failed to remove moderator" };
        }

        return { success: true };
    } catch (error) {
        console.error("Error removing moderator:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};



export const getDashboardStatistics = async () => {
    try {
        const token = useAuthStore.getState().tokenAdmin;


        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/admins/getDashboard`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get All Admin Dashboard statitistics Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to Get All Admin Dashboard statitistics" };
        }

        return { success: true, stats: result };
    } catch (error) {
        console.error("Error Get All Admin Dashboard statitistics:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const getDashboardStatisticsModerator = async () => {
    try {
        const token = useAuthStore.getState().tokenAdmin;


        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/moderators/getDashboard`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get All Moderator Dashboard statitistics Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to Get All Moderator Dashboard statitistics" };
        }

        return { success: true, stats: result };
    } catch (error) {
        console.error("Error Get All Moderator Dashboard statitistics:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};