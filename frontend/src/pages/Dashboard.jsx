
import { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Receipt,
  ShoppingBag,
  Utensils,
  Car,
  Home,
  CircleDollarSign
} from "lucide-react";

import { getAllExpenses } from "../services/expenseService";
import { getAllIncome } from "../services/incomeService";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Fetch income and expenses
  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [expenseData, incomeData] = await Promise.all([
        getAllExpenses(),
        getAllIncome()
      ]);

      setExpenses(expenseData);
      setIncomes(incomeData);
      setError("");

    } catch (err) {
      console.error("Dashboard API error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  // Get current month and year
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  // Check whether a transaction belongs to the current month
  const isCurrentMonth = (dateString) => {
    const [year, month] = String(dateString).split("-").map(Number);

    return (
      month === currentMonth &&
      year === currentYear
    );
  };

  // Current month's records only
  const monthlyIncomes = incomes.filter((income) =>
    isCurrentMonth(income.date)
  );

  const monthlyExpenses = expenses.filter((expense) =>
    isCurrentMonth(expense.date)
  );

  // Calculate current month's income
  const totalIncome = monthlyIncomes.reduce(
    (total, income) => total + Number(income.amount || 0),
    0
  );

  // Calculate current month's expenses
  const totalExpenses = monthlyExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  // Available balance and monthly savings
  const availableBalance = totalIncome - totalExpenses;
  const monthlyBalance = availableBalance;

  // Category-wise spending for current month
  const categoryTotals = monthlyExpenses.reduce((result, expense) => {
    const category = expense.category || "Other";

    result[category] =
      (result[category] || 0) + Number(expense.amount || 0);

    return result;
  }, {});

  const spending = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category,
      amount
    }))
    .sort((a, b) => b.amount - a.amount);

  const maxSpending = Math.max(
    ...spending.map((item) => item.amount),
    1
  );

  // Current month's income and expense transactions
  const allTransactions = [
    ...monthlyExpenses.map((item) => ({
      id: `expense-${item.id}`,
      name: item.title,
      category: item.category,
      date: item.date,
      amount: Number(item.amount),
      type: "expense"
    })),

    ...monthlyIncomes.map((item) => ({
      id: `income-${item.id}`,
      name: item.source,
      category: item.category,
      date: item.date,
      amount: Number(item.amount),
      type: "income"
    }))
  ];

  const recentTransactions = [...allTransactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  // Category icons
  const getCategoryIcon = (category) => {
    const value = category?.toLowerCase() || "";

    if (value.includes("food") || value.includes("grocery"))
      return Utensils;

    if (value.includes("travel") || value.includes("transport"))
      return Car;

    if (value.includes("rent") || value.includes("home"))
      return Home;

    if (value.includes("shopping"))
      return ShoppingBag;

    return Receipt;
  };

  // Dashboard summary cards
  const summaryCards = [
    {
      title: "Available Balance",
      amount: availableBalance,
      icon: Wallet,
      color: "blue"
    },
    {
      title: "Total Income",
      amount: totalIncome,
      icon: TrendingUp,
      color: "green"
    },
    {
      title: "Total Expenses",
      amount: totalExpenses,
      icon: TrendingDown,
      color: "red"
    },
    {
      title: "Monthly Savings",
      amount: monthlyBalance,
      icon: PiggyBank,
      color: "purple"
    }
  ];

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  if (loading) {
    return <div className="dashboard">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="dashboard">{error}</div>;
  }

  return (
    <div className="dashboard">

      {/* Dashboard Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Track your money. Manage your future.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="summary-card" key={card.title}>
              <div className="summary-top">
                <span>{card.title}</span>

                <div className={`summary-icon ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2>{formatCurrency(card.amount)}</h2>
            </div>
          );
        })}
      </div>

      {/* Spending Overview */}
      <div className="dashboard-content-grid">

        <div className="dashboard-panel spending-panel">
          <div className="panel-heading">
            <div>
              <h3>Category-wise Spending</h3>
              <p>Your expense distribution</p>
            </div>
          </div>

          {spending.length === 0 ? (
            <p>No expenses available for this month.</p>
          ) : (
            <div className="chart">
              {spending.map((item) => (
                <div className="chart-column" key={item.category}>
                  <div className="chart-bar-wrapper">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${(item.amount / maxSpending) * 100}%`
                      }}
                      title={formatCurrency(item.amount)}
                    />
                  </div>

                  <span>{item.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Financial Summary */}
        <div className="dashboard-panel savings-panel">
          <h3>Financial Summary</h3>
          <p>Your overall financial activity</p>

          <div className="savings-circle">
            <div>
              <strong>
                {monthlyExpenses.length + monthlyIncomes.length}
              </strong>
              <span>Transactions</span>
            </div>
          </div>

          <h2>{formatCurrency(availableBalance)}</h2>

          <p className="savings-message">
            Available balance
          </p>
        </div>

      </div>

      {/* Recent Transactions */}
      <div className="dashboard-panel transactions-panel">

        <div className="panel-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your latest income and expenses</p>
          </div>
        </div>

        <div className="transaction-list">

          {recentTransactions.length === 0 ? (
            <p>No transactions found for this month.</p>
          ) : (
            recentTransactions.map((item) => {
              const Icon =
                item.type === "income"
                  ? CircleDollarSign
                  : getCategoryIcon(item.category);

              return (
                <div className="transaction-item" key={item.id}>

                  <div className={`transaction-icon ${item.type === "income" ? "green" : "blue"}`}>
                    <Icon size={20} />
                  </div>

                  <div className="transaction-info">
                    <h4>{item.name}</h4>

                    <span>
                      {item.category} • {item.date}
                    </span>
                  </div>

                  <strong
                    className={
                      item.type === "income"
                        ? "income-amount"
                        : "expense-amount"
                    }
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                  </strong>

                </div>
              );
            })
          )}

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
