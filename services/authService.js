import useAuthStore from "/lib/store";

const API_BASE_URL = "https://houzerwa-f7fwevgrbjfehhb9.germanywestcentral-01.azurewebsites.net/api";

export const requestModeratorOtp = async (email) => {
    console.log("Requesting OTP for Moderator:", email);

    try {
        const response = await fetch(`${API_BASE_URL}/moderators/requestOtp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const result = await response.json();
        console.log("OTP Request Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to send OTP" };
        }

        return { success: true, message: "OTP sent successfully" };
    } catch (error) {
        console.error("Error requesting OTP:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const verifyModeratorOtp = async (email, otp) => {
    console.log("Verifying OTP for Moderator:", email, otp);

    try {
        const response = await fetch(`${API_BASE_URL}/moderators/verifyOtp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify( email, otp ),
        });

        const result = await response.json();
        console.log("OTP Verification Response:", result);

        if (response.ok) {
            const { token, moderator } = result;
            useAuthStore.getState().setToken(token);
            useAuthStore.getState().setRole("moderator");
            useAuthStore.getState().setUser(moderator);

            return { success: true, moderator };
        }

        return { success: false, message: result.message || "OTP verification failed" };
    } catch (error) {
        console.error("Error verifying OTP:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};




export const requestAdminOtp = async (email) => {
    console.log("Requesting OTP for Admin:", email);

    try {
        const response = await fetch(`${API_BASE_URL}/admins/requestOtp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const result = await response.json();
        console.log("OTP Request Response:", result);

        if (!response.ok) {
            return { success: false, message: result.message || "Failed to send OTP" };
        }

        return { success: true, message: "OTP sent successfully" };
    } catch (error) {
        console.error("Error requesting OTP:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};

export const verifyAdminOtp = async (email, otp) => {
    console.log("Verifying OTP for Admin:", email, otp);

    try {
        const response = await fetch(`${API_BASE_URL}/admins/verifyOtp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp }),
        });

        const result = await response.json();
        console.log("OTP Verification Response:", result);

        if (response.ok) {
            const { token, admin } = result;
            useAuthStore.getState().setToken(token);
            useAuthStore.getState().setRole("admin");
            useAuthStore.getState().setUser(admin);

            return { success: true, admin };
        }

        return { success: false, message: result.message || "OTP verification failed" };
    } catch (error) {
        console.error("Error verifying OTP:", error);
        return { success: false, message: "Something went wrong. Please try again." };
    }
};