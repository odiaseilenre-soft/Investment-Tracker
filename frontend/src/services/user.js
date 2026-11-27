import api from "./api.js";

export const getCurrentUser = async () => {
    const response = await api.get('/api/users/me');

    return response.data;
};

export const updateProfile = async (profileData) => {
    const response = await api.patch(
        "/api/users/update-profile",
        profileData
    );

    return response.data;
};

export const changePassword = async (passwordData) => {
    const response = await api.patch("/api/users/change-password", passwordData);

    return response.data;
};

export const updatePreferences = async (preferencesData) => {
    const response = await api.patch(
        "/api/users/update-preferences",
        preferencesData
    );

    return response.data;
};
