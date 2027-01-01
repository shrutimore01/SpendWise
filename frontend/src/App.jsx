
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Budgets from "./pages/Budgets";
import Analytics from "./pages/Analytics";
import Income from "./pages/Income";
import MonthlyHistory from "./pages/MonthlyHistory";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";

import MainLayout from "./compontes/layout/MainLayout.jsx";
import ProtectedRoute from "./compontes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/income" element={<Income />} />
            <Route path="/history" element={<MonthlyHistory />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
