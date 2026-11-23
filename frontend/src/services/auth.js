import api from "./api.js";

let refreshPromise = null;

export const register = async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
};

export const verifyEmail = async (token) => {
    const response = await api.post('/api/auth/verify-email', {
        token
    });

    return response.data;
};

export const loginUser = async (credential) => {
    const response = await api.post('/api/auth/login', credential);
    return response.data;
};

export const refreshAccessToken = async () => {
    if (!refreshPromise) {
        refreshPromise = api.post('/api/auth/refresh')
            .then(response => response.data)
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
};

export const logout = async () => {
    const response = await api.post('/api/auth/logout');
    return response.data;
};

export const logoutAll = async () => {
    const response = await api.post('/api/auth/logout-all');
    return response.data;
};
