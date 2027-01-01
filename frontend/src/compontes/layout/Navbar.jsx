
import { Bell, Search, LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/expenses": "Expenses",
    "/budgets": "Budgets",
    "/analytics": "Analytics",
    "/income": "Income"
  };

  const title = pageTitles[location.pathname] || "SpendWise";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <div>
        <h2>{title}</h2>
        <p>Welcome back! Here's your financial overview.</p>
      </div>

      <div className="navbar-actions">
        <button className="icon-button" aria-label="Search">
          <Search size={20} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile">
          <div className="profile-avatar">S</div>
          <span>My Account</span>
        </div>

        <button
          className="icon-button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
