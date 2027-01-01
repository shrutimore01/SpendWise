
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Receipt,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  CircleDollarSign,
  TrendingUp,
  History
} from "lucide-react";

function Sidebar() {

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Expenses", path: "/expenses", icon: Receipt },
    { name: "Income", path: "/income", icon: TrendingUp },
    { name: "Budgets", path: "/budgets", icon: Wallet },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    { name: "Monthly History", path: "/history", icon: History }
  ];

  return (
    <aside className="sidebar">

      <div className="brand">
        <CircleDollarSign size={30} />
        <h2>SpendWise</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;
