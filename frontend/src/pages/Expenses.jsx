
import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Receipt
} from "lucide-react";

import {
  getAllExpenses,
  addExpense,
  updateExpense,
  deleteExpense
} from "../services/expenseService";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Food",
    amount: "",
    date: new Date().toISOString().slice(0, 10)
  });

  // Fetch expenses from Spring Boot
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllExpenses();
      setExpenses(data);

    } catch (err) {
      console.error("Error fetching expenses:", err);
      setError("Unable to load expenses. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Get current month and year
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  // Filter current month's expenses
  const monthlyExpenses = expenses.filter((expense) => {
    const [year, month] = String(expense.date).split("-").map(Number);

    return (
      month === currentMonth &&
      year === currentYear
    );
  });

  // Calculate current month's total expenses
  const totalExpense = monthlyExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  // Handle form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const expenseData = {
        title: form.title.trim(),
        category: form.category,
        amount: Number(form.amount),
        date: form.date
      };

      if (
        !expenseData.title ||
        !Number.isFinite(expenseData.amount) ||
        expenseData.amount <= 0 ||
        !expenseData.date
      ) {
        setError("Please enter valid expense details.");
        return;
      }

      if (editingId !== null) {
        await updateExpense(editingId, expenseData);
      } else {
        await addExpense(expenseData);
      }

      closeForm();
      await fetchExpenses();

    } catch (err) {
      console.error("Error saving expense:", err);
      setError("Unable to save expense. Please try again.");
    }
  };

  // Edit expense
  const handleEdit = (expense) => {
    setForm({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
      date: expense.date
    });

    setEditingId(expense.id);
    setShowForm(true);
  };

  // Delete expense
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      setError("");

      await deleteExpense(id);
      await fetchExpenses();

    } catch (err) {
      console.error("Error deleting expense:", err);
      setError("Unable to delete expense.");
    }
  };

  // Close form and reset values
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);

    setForm({
      title: "",
      category: "Food",
      amount: "",
      date: new Date().toISOString().slice(0, 10)
    });
  };

  // Search current month's expenses
  const filteredExpenses = monthlyExpenses.filter((expense) =>
    `${expense.title} ${expense.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="expenses-page">

      {/* Page Heading */}
      <div className="expenses-heading">
        <div>
          <h1>Expense Management</h1>
          <p>Track and manage your daily expenses.</p>
        </div>

        <button
          className="expense-add-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Expense
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="expense-error">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="expense-summary">

        <div className="expense-summary-card">
          <div className="expense-summary-icon">
            <Receipt size={23} />
          </div>

          <p>Total Expenses</p>

          <h2>
            ₹{totalExpense.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="expense-summary-card">
          <div className="expense-summary-icon">
            <Receipt size={23} />
          </div>

          <p>Total Transactions</p>

          <h2>{monthlyExpenses.length}</h2>
        </div>

      </div>

      {/* Expense Table */}
      <div className="expenses-table-panel">

        <div className="expenses-table-heading">
          <div>
            <h3>Current Month Expenses</h3>
            <p>Your expense records for this month</p>
          </div>

          <div className="expense-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search expenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="expense-table-wrapper">

          <table className="expense-table">

            <thead>
              <tr>
                <th>Expense</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="5" className="no-expenses">
                    Loading expenses...
                  </td>
                </tr>
              ) : filteredExpenses.length > 0 ? (

                filteredExpenses.map((expense) => (

                  <tr key={expense.id}>

                    <td className="expense-title">
                      {expense.title}
                    </td>

                    <td>
                      <span className="expense-category">
                        {expense.category}
                      </span>
                    </td>

                    <td>{expense.date}</td>

                    <td className="expense-table-amount">
                      ₹{Number(expense.amount).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <div className="expense-actions">

                        <button
                          className="edit-expense"
                          onClick={() => handleEdit(expense)}
                          aria-label="Edit expense"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-expense"
                          onClick={() => handleDelete(expense.id)}
                          aria-label="Delete expense"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" className="no-expenses">
                    No expenses found for this month.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* Add/Edit Expense Modal */}
      {showForm && (

        <div className="expense-modal-overlay">

          <div className="expense-modal">

            <div className="expense-modal-heading">

              <h2>
                {editingId !== null
                  ? "Edit Expense"
                  : "Add New Expense"}
              </h2>

              <button onClick={closeForm}>
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <label>Expense Title</label>

              <input
                type="text"
                name="title"
                placeholder="Enter expense name"
                value={form.title}
                onChange={handleChange}
                required
              />

              <label>Amount (₹)</label>

              <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                required
              />

              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Other">Other</option>
              </select>

              <label>Date</label>

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />

              <div className="expense-modal-actions">

                <button
                  type="button"
                  className="cancel-expense"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-expense"
                >
                  {editingId !== null
                    ? "Update Expense"
                    : "Save Expense"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Expenses;
