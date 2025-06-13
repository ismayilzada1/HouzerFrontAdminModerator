import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzerwa-f7fwevgrbjfehhb9.germanywestcentral-01.azurewebsites.net/api";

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

        return { success: true, agencies: result };
    } catch (error) {
        console.error("Error Get Pending Agencies:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const acceptAgency = async (agencyId, description) => {
    try {
        if (!agencyId ) {
            return { success: false, message: "Agency ID is missing." };
        }

        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const bodyData = {
            status: "approved",
            statusDescription: "accepted"
        };

        const response = await fetch(`${API_BASE_URL}/changeCompanyStatus/${agencyId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(bodyData)
        });

        const result = await response.json();
        console.log("Accept Agency Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to accept Agency" };
        }

        return { success: true, agency: result };
    } catch (error) {
        console.error("Error accepting Agency:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const rejectAgency = async (agencyId, statusDescription) => {
    try {
        if (!agencyId ) {
            return { success: false, message: "Agency ID is missing." };
        }

        const token = useAuthStore.getState().tokenAdmin;

        if (!token) {
            return { success: false, message: "Authentication token is missing." };
        }

        const bodyData = {
            status: "rejected",
            statusDescription
        };

        const response = await fetch(`${API_BASE_URL}/changeCompanyStatus/${agencyId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(bodyData)
        });

        const result = await response.json();
        console.log("Reject Agency Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to reject Agency" };
        }

        return { success: true, agency: result };
    } catch (error) {
        console.error("Error accepting Agency:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};
