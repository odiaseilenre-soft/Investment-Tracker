import api from "./api.js";

export const getCurrentUser = async () => {
    const response = await api.get('/api/users/me');

    return response.data;
};
