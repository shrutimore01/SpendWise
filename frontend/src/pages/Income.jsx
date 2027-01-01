
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Wallet,
  TrendingUp,
  IndianRupee
} from "lucide-react";

import {
  getAllIncome,
  addIncome,
  updateIncome,
  deleteIncome
} from "../services/incomeService";

function Income() {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    source: "",
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    description: ""
  });

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    try {
      const data = await getAllIncome();
      setIncomes(data);
    } catch (error) {
      console.error("Income loading error:", error);
      alert("Unable to load income records.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const monthlyIncomes = incomes.filter((item) => {
    const [year, month] = item.date.split("-").map(Number);

    return (
      month === currentMonth + 1 &&
      year === currentYear
    );
  });

  const totalIncome = monthlyIncomes.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const monthlyIncome = totalIncome;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      source: "",
      amount: "",
      category: "",
      date: new Date().toISOString().split("T")[0],
      description: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.source.trim() || Number(formData.amount) <= 0) {
      alert("Please enter a source and a valid amount.");
      return;
    }

    const income = {
      ...formData,
      amount: Number(formData.amount)
    };

    try {
      if (editId) {
        await updateIncome(editId, income);
      } else {
        await addIncome(income);
      }

      await fetchIncome();
      resetForm();
    } catch (error) {
      console.error("Income saving error:", error);
      alert("Unable to save income.");
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setFormData({
      source: item.source,
      amount: item.amount,
      category: item.category,
      date: item.date,
      description: item.description || ""
    });

    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this income?")) {
      return;
    }

    try {
      await deleteIncome(id);
      await fetchIncome();
    } catch (error) {
      console.error("Income deletion error:", error);
      alert("Unable to delete income.");
    }
  };

  if (loading) {
    return <div className="income-page">Loading income...</div>;
  }

  return (
    <div className="income-page">

      <div className="income-heading">
        <div>
          <h1>Income Management</h1>
          <p>Track your earnings and manage your income.</p>
        </div>

        <button
          className="add-income-btn"
          onClick={() => {
            setEditId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Income
        </button>
      </div>

      <div className="income-summary-grid">

        <div className="income-summary-card">
          <Wallet size={24} />
          <p>Total Income</p>
          <h2>{formatCurrency(totalIncome)}</h2>
        </div>

        <div className="income-summary-card">
          <TrendingUp size={24} />
          <p>This Month</p>
          <h2>{formatCurrency(monthlyIncome)}</h2>
        </div>

        <div className="income-summary-card">
          <IndianRupee size={24} />
          <p>Total Transactions</p>
          <h2>{monthlyIncomes.length}</h2>
        </div>

      </div>

      {showForm && (
        <div className="income-form-panel">
          <h3>{editId ? "Edit Income" : "Add New Income"}</h3>

          <form onSubmit={handleSubmit}>

            <label>Income Source</label>
            <input
              type="text"
              name="source"
              placeholder="e.g. Company Salary"
              value={formData.source}
              onChange={handleChange}
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={formData.amount}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />

            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Business">Business</option>
              <option value="Investment">Investment</option>
              <option value="Other">Other</option>
            </select>

            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />

            <div className="income-form-actions">
              <button type="submit" className="add-income-btn">
                {editId ? "Update Income" : "Save Income"}
              </button>

              <button
                type="button"
                className="cancel-income-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      <div className="income-history-panel">

        <div className="income-history-heading">
          <div>
            <h3>Income History</h3>
            <p>Your income records for this month</p>
          </div>
        </div>

        {monthlyIncomes.length === 0 ? (
          <p>No income records found for this month. Click Add Income to get started.</p>
        ) : (
          <div className="income-table-wrapper">
            <table className="income-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {monthlyIncomes.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.source}</strong>
                      <small>{item.description}</small>
                    </td>

                    <td>{item.category}</td>
                    <td>{item.date}</td>

                    <td className="income-amount">
                      +{formatCurrency(item.amount)}
                    </td>

                    <td>
                      <div className="income-actions">
                        <button onClick={() => handleEdit(item)}>
                          <Pencil size={16} />
                        </button>

                        <button onClick={() => handleDelete(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default Income;
