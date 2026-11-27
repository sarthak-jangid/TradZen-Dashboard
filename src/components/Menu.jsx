import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { API_BASE_URL, FRONTEND_URL } from "../api";
import { clearSession } from "../features/auth/authSlice";
import { resetPortfolio } from "../features/portfolio/portfolioSlice";
import { closeTradeWindows } from "../features/trading/tradingSlice";
import "./menu.css";

const Menu = ({ userName }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const authenticatedUser = useSelector((state) => state.auth.user);
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const displayName = authenticatedUser?.username || userName || "USER";

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await axios.get(`${API_BASE_URL}/logout`, {
        withCredentials: true,
      });
      dispatch(clearSession());
      dispatch(resetPortfolio());
      dispatch(closeTradeWindows());
      window.location.href = `${FRONTEND_URL}/?logout=true`;
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const handleMenuClick = (idx) => {
    setSelectedMenu(idx);
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    "Dashboard",
    "Orders",
    "Holdings",
    "Positions",
    "Funds",
    "Apps",
  ];

  return (
    <div className="menu-container">
      <div className="menu-left">
        <img src="/logo.png" alt="Logo" className="logo" />
        <button
          className="menu-toggle"
          type="button"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="dashboard-menu-items"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul
          className={`menu-items${isMobileMenuOpen ? " menu-items-open" : ""}`}
          id="dashboard-menu-items"
        >
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <Link
                to={idx === 0 ? "/" : `/${item.toLowerCase()}`}
                onClick={() => handleMenuClick(idx)}
                className={selectedMenu === idx ? "active-link" : ""}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="profile-section"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <div className="avatar">
          {displayName.slice(0, 2).toUpperCase()}
        </div>
        <span className="username">{displayName}</span>
        <i
          className={`fa-solid fa-caret-down caret ${
            isDropdownOpen ? "rotate" : ""
          }`}
        ></i>

        {isDropdownOpen && (
          <div className="dropdown">
            <p
              onClick={() => (window.location.href = `${FRONTEND_URL}/`)}
            >
              🏠 Go to Home
            </p>
            <p onClick={handleLogout} className="logout">
              🚪 Logout
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
