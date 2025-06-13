import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzerwa-f7fwevgrbjfehhb9.germanywestcentral-01.azurewebsites.net/api";

export const createListing = async (ListingData ) => {
    try {
        const token = useAuthStore.getState().token;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/properties`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(ListingData)
        });

        const result = await response.json();
        console.log("Create Listing Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to create listing" };
        }

        return { success: true, listing: result };
    } catch (error) {
        console.error("Error creating listing:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const getActiveAnnouncements = async () => {
    try {
        const status = "approved";

        const response = await fetch(`${API_BASE_URL}/properties/getPropertiesByStatus/${status}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await response.json();
        console.log("Get Active Announcements Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to fetch active announcements" };
        }

        return { success: true, activeAnnouncements: result };
    } catch (error) {
        console.error("Error fetching active announcements:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};



export const getPendingAnnouncements = async () => {
    try {
        const token = useAuthStore.getState();

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const status = "pending";

        const response = await fetch(`${API_BASE_URL}/properties/getPropertiesByStatus/${status}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get Pending Announcements Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to fetch Pending announcements" };
        }

        return { success: true, pendingAnnouncements: result };
    } catch (error) {
        console.error("Error fetching Pending announcements:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};



export const acceptAnnouncement = async (announcementId, description) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const bodyData = {
            status: "approved",
            description
        };

        const response = await fetch(`${API_BASE_URL}/logs/${announcementId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(bodyData)
        });

        const result = await response.json();
        console.log("Accept Announcement Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to accept announcement" };
        }

        return { success: true, announcement: result };
    } catch (error) {
        console.error("Error accepting announcement:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const rejectAnnouncement = async (announcementId, description) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const bodyData = {
            status: "rejected",
            description
        };

        const response = await fetch(`${API_BASE_URL}/logs/${announcementId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(bodyData)
        });

        const result = await response.json();
        console.log("Reject Announcement Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to Reject announcement" };
        }

        return { success: true, announcement: result };
    } catch (error) {
        console.error("Error accepting announcement:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const getReportedAnnouncements = async () => {
    try {
        const token = useAuthStore.getState().tokenAdmin;


        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }


        const response = await fetch(`${API_BASE_URL}/properties/complainon`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });

        const result = await response.json();
        console.log("Get reported Announcement Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to get reported announcement" };
        }

        return { success: true, reportedAnnouncements: result };
    } catch (error) {
        console.error("Error accepting announcement:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const ignoreReportedAnnouncement = async (announcementId) => {
    try {
        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const response = await fetch(`${API_BASE_URL}/properties/ignorecomplainon`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({announcementId})
        });

        const result = await response.json();
        console.log("Ignore Announcement Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to ignore announcement" };
        }

        return { success: true, announcement: result };
    } catch (error) {
        console.error("Error ignoring announcement:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};
