
import api from "./api.js";

// Create a transaction
export const createTransaction = async (data) => {
    const response = await api.post('/api/transaction', data);

    return response.data;
};

// Retrieve all transactions belonging to the authenticated user
export const getUserTransactions = async () => {
    const response = await api.get('/api/transaction');

    return response.data;
};

// Retrieve transactions belonging to a particular investment
export const getTransactionsByInvestment = async (investmentId) => {
    const response = await api.get(`/api/transaction/${investmentId}`);

    return response.data;
};
