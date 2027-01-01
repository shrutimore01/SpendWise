
import api from "./api";

const API_URL = "/budgets";

// Get all budgets
export const getAllBudgets = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Add budget
export const addBudget = async (budget) => {
  const response = await api.post(API_URL, budget);
  return response.data;
};

// Get budget by ID
export const getBudgetById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Update budget
export const updateBudget = async (id, budget) => {
  const response = await api.put(`${API_URL}/${id}`, budget);
  return response.data;
};

// Delete budget
export const deleteBudget = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};
// Get budgets by month and year
export const getBudgetsByMonthAndYear = async (month, year) => {
  const response = await api.get(
    `${API_URL}/filter?month=${month}&year=${year}`
  );
  return response.data;
};