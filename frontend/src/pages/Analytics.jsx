
import { useEffect, useState } from "react";
import {
  BarChart3,
  Wallet,
  Receipt,
  TrendingUp,
  PieChart,
  CalendarDays
} from "lucide-react";

import { getAllExpenses } from "../services/expenseService";

function Analytics() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const data = await getAllExpenses();
      setExpenses(data);
    } catch (err) {
      console.error("Analytics API error:", err);
      setError("Unable to load analytics data.");
    } finally {
      setLoading(false);
    }
  };

  // Current month and year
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

  // Current month's total spending
  const totalExpenses = monthlyExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  // Average expense
  const averageExpense =
    monthlyExpenses.length > 0
      ? totalExpenses / monthlyExpenses.length
      : 0;

  // Category-wise spending for current month
  const categoryTotals = monthlyExpenses.reduce((result, expense) => {
    const category = expense.category || "Other";

    result[category] =
      (result[category] || 0) + Number(expense.amount || 0);

    return result;
  }, {});

  const categories = Object.entries(categoryTotals)
    .map(([name, amount]) => ({
      name,
      amount,
      percentage:
        totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);

  const highestCategory = categories[0];

  // Monthly spending trend using all historical expenses
  const monthlyTotals = expenses.reduce((result, expense) => {
    const [year, month] = String(expense.date).split("-").map(Number);

    if (year && month) {
      const monthKey = `${year}-${String(month).padStart(2, "0")}`;

      result[monthKey] =
        (result[monthKey] || 0) + Number(expense.amount || 0);
    }

    return result;
  }, {});

  const monthlyData = Object.entries(monthlyTotals)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-6)
    .map(([key, amount]) => {
      const [year, month] = key.split("-").map(Number);

      return [
        new Date(year, month - 1, 1).toLocaleString("en-IN", {
          month: "short",
          year: "numeric"
        }),
        amount
      ];
    });

  const maxMonthlyAmount = Math.max(
    ...monthlyData.map((item) => item[1]),
    1
  );

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  if (loading) {
    return <div className="analytics-page">Loading analytics...</div>;
  }

  if (error) {
    return <div className="analytics-page">{error}</div>;
  }

  return (
    <div className="analytics-page">

      <div className="analytics-heading">
        <div>
          <h1>Analytics Overview</h1>
          <p>Understand your spending habits and financial activity.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="analytics-summary-grid">

        <div className="analytics-card">
          <div className="analytics-card-top">
            <span>Total Spending</span>
            <Wallet size={22} />
          </div>
          <h2>{formatCurrency(totalExpenses)}</h2>
          <p>This month's expenses</p>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <span>Total Transactions</span>
            <Receipt size={22} />
          </div>
          <h2>{monthlyExpenses.length}</h2>
          <p>This month's transactions</p>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <span>Average Expense</span>
            <TrendingUp size={22} />
          </div>
          <h2>{formatCurrency(averageExpense)}</h2>
          <p>Average per transaction</p>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <span>Highest Category</span>
            <PieChart size={22} />
          </div>
          <h2>{highestCategory?.name || "N/A"}</h2>
          <p>
            {highestCategory
              ? formatCurrency(highestCategory.amount)
              : "No expenses yet"}
          </p>
        </div>

      </div>

      {/* Category Analysis */}
      <div className="analytics-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Category-wise Analysis</h3>
            <p>This month's spending distribution.</p>
          </div>
        </div>

        {categories.length === 0 ? (
          <p>No expense data available for this month.</p>
        ) : (
          <div className="category-analysis">
            {categories.map((item) => (
              <div className="category-row" key={item.name}>
                <div className="category-details">
                  <strong>{item.name}</strong>
                  <span>{formatCurrency(item.amount)}</span>
                </div>

                <div className="category-progress">
                  <div
                    className="category-progress-fill"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <span className="category-percentage">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly Analysis - All Historical Records */}
      <div className="analytics-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Monthly Spending Trend</h3>
            <p>Historical expense activity for the last six recorded months.</p>
          </div>
          <CalendarDays size={22} />
        </div>

        {monthlyData.length === 0 ? (
          <p>No monthly data available.</p>
        ) : (
          <div className="analytics-chart">
            {monthlyData.map(([month, amount]) => (
              <div className="analytics-chart-column" key={month}>
                <strong>{formatCurrency(amount)}</strong>

                <div className="analytics-chart-bar-wrapper">
                  <div
                    className="analytics-chart-bar"
                    style={{
                      height: `${(amount / maxMonthlyAmount) * 100}%`
                    }}
                  />
                </div>

                <span>{month}</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Analytics;
