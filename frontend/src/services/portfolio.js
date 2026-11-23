import api from "./api.js";

export const getPortfolio = async () => {
    const response = await api.post('/api/portfolio');

    return response.data;
}