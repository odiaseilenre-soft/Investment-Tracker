import api from "./api.js";

export const createInvestment = async (data) => {
    const response =await api.post('/api/investments', data);

    return response.data;
}

export const getInvestments = async () => {
    const response = await api.get('/api/investments');

    return response.data;
}

export const getInvestmentById = async (id) => {
    const response = await api.get(`/api/investments/${id}`);
    
    return response.data;
}


export const updateInvestmentPrices = async () => {
    const response = await api.patch("/api/investments/update-prices");
    return response.data;
};