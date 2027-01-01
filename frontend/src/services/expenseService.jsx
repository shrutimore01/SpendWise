
import api from "./api";

const API_URL = "/expenses";

export const getAllExpenses = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

export const getExpenseById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await api.post(API_URL, expense);
  return response.data;
};

export const updateExpense = async (id, expense) => {
  const response = await api.put(`${API_URL}/${id}`, expense);
  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};
