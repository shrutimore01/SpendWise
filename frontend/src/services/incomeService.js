
import api from "./api";

const API_URL = "/income";

// Get all income
export const getAllIncome = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Get income by ID
export const getIncomeById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Add income
export const addIncome = async (income) => {
  const response = await api.post(API_URL, income);
  return response.data;
};

// Update income
export const updateIncome = async (id, income) => {
  const response = await api.put(`${API_URL}/${id}`, income);
  return response.data;
};

// Delete income
export const deleteIncome = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};
