
import { useEffect, useState } from "react";
import {
  Wallet,
  Plus,
  Pencil,
  Trash2,
  Target,
  IndianRupee
} from "lucide-react";

import {
  getBudgetsByMonthAndYear,
  addBudget,
  updateBudget,
  deleteBudget
} from "../services/budgetService";

import { getAllExpenses } from "../services/expenseService";

function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    category: "",
    budgetLimit: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });

  useEffect(() => {
    fetchData();
  }, []);

  // Fetch current month's budgets and expenses
  const fetchData = async () => {
    try {
      const currentMonth = new Date().getMonth() + 1;
      const currentYear = new Date().getFullYear();

      const [budgetData, expenseData] = await Promise.all([
        getBudgetsByMonthAndYear(currentMonth, currentYear),
        getAllExpenses()
      ]);

      setBudgets(budgetData);
      setExpenses(expenseData);

    } catch (error) {
      console.error("Error loading budgets:", error);
      alert("Unable to load budget data.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  // Calculate spending for each budget category
  const getSpentAmount = (budget) => {
    return expenses
      .filter((expense) => {
        const date = new Date(expense.date);

        return (
          expense.category?.toLowerCase() ===
            budget.category?.toLowerCase() &&
          date.getMonth() + 1 === budget.month &&
          date.getFullYear() === budget.year
        );
      })
      .reduce((total, expense) => {
        return total + Number(expense.amount || 0);
      }, 0);
  };

  const totalBudget = budgets.reduce(
    (sum, budget) => sum + Number(budget.budgetLimit || 0),
    0
  );

  const totalSpent = budgets.reduce(
    (sum, budget) => sum + getSpentAmount(budget),
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update budget
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.category ||
      Number(formData.budgetLimit) <= 0
    ) {
      alert("Please enter a category and valid budget amount.");
      return;
    }

    const budget = {
      category: formData.category,
      budgetLimit: Number(formData.budgetLimit),
      month: Number(formData.month),
      year: Number(formData.year)
    };

    try {
      if (editId) {
        await updateBudget(editId, budget);
      } else {
        await addBudget(budget);
      }

      await fetchData();
      resetForm();

    } catch (error) {
      console.error("Error saving budget:", error);
      alert("Unable to save budget.");
    }
  };

  const handleEdit = (budget) => {
    setEditId(budget.id);

    setFormData({
      category: budget.category,
      budgetLimit: budget.budgetLimit,
      month: budget.month,
      year: budget.year
    });

    setShowForm(true);
  };

  // Delete budget
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) {
      return;
    }

    try {
      await deleteBudget(id);
      await fetchData();

    } catch (error) {
      console.error("Error deleting budget:", error);
      alert("Unable to delete budget.");
    }
  };

  const resetForm = () => {
    setFormData({
      category: "",
      budgetLimit: "",
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear()
    });

    setEditId(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="budgets-page">Loading budgets...</div>;
  }

  return (
    <div className="budgets-page">

      {/* Page Heading */}
      <div className="budgets-heading">
        <div>
          <h1>Budget Management</h1>
          <p>Plan your spending and stay within your limits.</p>
        </div>

        <button
          className="add-budget-btn"
          onClick={() => {
            setEditId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Budget
        </button>
      </div>

      {/* Summary Cards */}
      <div className="budget-summary-grid">

        <div className="budget-summary-card">
          <Wallet size={24} />
          <p>Total Budget</p>
          <h2>{formatCurrency(totalBudget)}</h2>
        </div>

        <div className="budget-summary-card">
          <IndianRupee size={24} />
          <p>Total Spent</p>
          <h2>{formatCurrency(totalSpent)}</h2>
        </div>

        <div className="budget-summary-card">
          <Target size={24} />
          <p>Remaining Budget</p>
          <h2>{formatCurrency(totalBudget - totalSpent)}</h2>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="budget-form-panel">
          <h3>{editId ? "Edit Budget" : "Create New Budget"}</h3>

          <form onSubmit={handleSubmit}>

            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Shopping">Shopping</option>
              <option value="Travel">Travel</option>
              <option value="Housing">Housing</option>
              <option value="Health">Health</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>

            <label>Budget Limit (₹)</label>
            <input
              type="number"
              name="budgetLimit"
              value={formData.budgetLimit}
              onChange={handleChange}
              min="1"
              required
            />

            <label>Month</label>
            <select
              name="month"
              value={formData.month}
              onChange={handleChange}
            >
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {new Date(2026, index, 1).toLocaleString("en-IN", {
                    month: "long"
                  })}
                </option>
              ))}
            </select>

            <label>Year</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="2000"
              required
            />

            <div className="budget-form-actions">
              <button type="submit" className="add-budget-btn">
                {editId ? "Update Budget" : "Save Budget"}
              </button>

              <button
                type="button"
                className="cancel-budget-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Current Month Budget Cards */}
      <div className="budget-list">
        <h3>Your Budgets</h3>

        {budgets.length === 0 ? (
          <p>No budgets created for this month yet. Click Add Budget to get started.</p>
        ) : (
          <div className="budget-cards-grid">

            {budgets.map((budget) => {
              const spent = getSpentAmount(budget);
              const limit = Number(budget.budgetLimit);
              const remaining = limit - spent;

              const percentage = limit > 0
                ? (spent / limit) * 100
                : 0;

              return (
                <div className="budget-card" key={budget.id}>

                  <div className="budget-card-top">
                    <div>
                      <h3>{budget.category}</h3>
                      <p>
                        {new Date(
                          budget.year,
                          budget.month - 1
                        ).toLocaleString("en-IN", {
                          month: "long",
                          year: "numeric"
                        })}
                      </p>
                    </div>

                    <div className="budget-actions">
                      <button onClick={() => handleEdit(budget)}>
                        <Pencil size={17} />
                      </button>

                      <button onClick={() => handleDelete(budget.id)}>
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="budget-amounts">
                    <div>
                      <span>Spent</span>
                      <strong>{formatCurrency(spent)}</strong>
                    </div>

                    <div>
                      <span>Limit</span>
                      <strong>{formatCurrency(limit)}</strong>
                    </div>
                  </div>

                  <div className="budget-progress">
                    <div
                      className={
                        percentage > 100
                          ? "budget-progress-fill exceeded"
                          : "budget-progress-fill"
                      }
                      style={{
                        width: `${Math.min(percentage, 100)}%`
                      }}
                    />
                  </div>

                  <div className="budget-footer">
                    <span>{percentage.toFixed(1)}% used</span>

                    <strong className={remaining < 0 ? "over-budget" : ""}>
                      {remaining < 0
                        ? `${formatCurrency(Math.abs(remaining))} over budget`
                        : `${formatCurrency(remaining)} remaining`}
                    </strong>
                  </div>

                </div>
              );
            })}

          </div>
        )}
      </div>

    </div>
  );
}

export default Budgets;
