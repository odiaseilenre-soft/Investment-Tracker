import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

let token = null;

// Allows AuthContext to update the access token
export const setAccessToken = (accessToken) => {
    token = accessToken;
};

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

export { API_BASE_URL };

export default api;