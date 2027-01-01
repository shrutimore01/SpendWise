
import { useEffect, useState } from "react";
import { Wallet, TrendingUp, Receipt, CalendarDays } from "lucide-react";

import { getAllExpenses } from "../services/expenseService";
import { getAllIncome } from "../services/incomeService";
import { getAllBudgets } from "../services/budgetService";

function MonthlyHistory() {
  const today = new Date();

  const [month, setMonth] = useState(String(today.getMonth() + 1));
  const [year, setYear] = useState(String(today.getFullYear()));

  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const [expenseData, incomeData, budgetData] =
        await Promise.all([
          getAllExpenses(),
          getAllIncome(),
          getAllBudgets()
        ]);

      setExpenses(expenseData);
      setIncomes(incomeData);
      setBudgets(budgetData);
    } catch (error) {
      console.error("History loading error:", error);
      alert("Unable to load monthly history.");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const monthlyExpenses = expenses.filter((item) => {
    const [itemYear, itemMonth] = item.date.split("-").map(Number);

    return (
      itemMonth === Number(month) &&
      itemYear === Number(year)
    );
  });

  const monthlyIncomes = incomes.filter((item) => {
    const [itemYear, itemMonth] = item.date.split("-").map(Number);

    return (
      itemMonth === Number(month) &&
      itemYear === Number(year)
    );
  });

  const monthlyBudgets = budgets.filter(
    (item) =>
      Number(item.month) === Number(month) &&
      Number(item.year) === Number(year)
  );

  const totalExpense = monthlyExpenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const totalIncome = monthlyIncomes.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const totalBudget = monthlyBudgets.reduce(
    (sum, item) => sum + Number(item.budgetLimit || 0),
    0
  );

  const monthName = new Date(
    Number(year),
    Number(month) - 1
  ).toLocaleString("en-IN", { month: "long" });

  if (loading) {
    return <div className="history-page">Loading history...</div>;
  }

  return (
    <div className="history-page">

      <div className="history-heading">
        <div>
          <h1>Monthly History</h1>
          <p>View your previous monthly financial records.</p>
        </div>
      </div>

      {/* Month and Year Selection */}
      <div className="history-filter">
        <CalendarDays size={22} />

        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        >
          {Array.from({ length: 12 }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {new Date(2027, index).toLocaleString("en-IN", {
                month: "long"
              })}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          min="2000"
          max="2100"
        />
      </div>

      <h2>{monthName} {year} Summary</h2>

      {/* Summary Cards */}
      <div className="history-summary-grid">

        <div className="history-summary-card">
          <TrendingUp size={24} />
          <p>Total Income</p>
          <h2>{formatCurrency(totalIncome)}</h2>
        </div>

        <div className="history-summary-card">
          <Receipt size={24} />
          <p>Total Expenses</p>
          <h2>{formatCurrency(totalExpense)}</h2>
        </div>

        <div className="history-summary-card">
          <Wallet size={24} />
          <p>Total Budget</p>
          <h2>{formatCurrency(totalBudget)}</h2>
        </div>

        <div className="history-summary-card">
          <TrendingUp size={24} />
          <p>Monthly Balance</p>
          <h2>{formatCurrency(totalIncome - totalExpense)}</h2>
        </div>

      </div>

      {/* Income History */}
      <div className="history-panel">
        <h3>Income Records</h3>

        {monthlyIncomes.length === 0 ? (
          <p>No income records for this month.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {monthlyIncomes.map((item) => (
                <tr key={item.id}>
                  <td>{item.source}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Expense History */}
      <div className="history-panel">
        <h3>Expense Records</h3>

        {monthlyExpenses.length === 0 ? (
          <p>No expense records for this month.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {monthlyExpenses.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Budget History */}
      <div className="history-panel">
        <h3>Budget Records</h3>

        {monthlyBudgets.length === 0 ? (
          <p>No budget records for this month.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Budget Limit</th>
              </tr>
            </thead>

            <tbody>
              {monthlyBudgets.map((item) => (
                <tr key={item.id}>
                  <td>{item.category}</td>
                  <td>{formatCurrency(item.budgetLimit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

export default MonthlyHistory;
