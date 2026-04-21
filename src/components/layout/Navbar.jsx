// components/layout/Navbar.js
import { useState, useEffect } from "react";
import { FiMenu, FiUser, FiSearch, FiSun, FiMoon, FiBell } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchSearchResults } from "../../features/auth/userSlice";
import { fetchNotifications, markAsRead } from "../../features/auth/notificationSlice";

export default function Navbar({ setSidebarOpen }) {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [openNotif, setOpenNotif] = useState(false);

const { list: notifications } = useSelector(
  (state) => state.notifications
);
  const [query, setQuery] = useState("");
const dispatch = useDispatch();
const { searchResults } = useSelector((state) => state.users);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);
useEffect(() => {
  const delay = setTimeout(() => {
    if (query.trim()) {
      dispatch(fetchSearchResults(query));
    }
  }, 400); // 👈 debounce

  return () => clearTimeout(delay);
}, [query, dispatch]);

useEffect(() => {
  if (isAuthenticated) {
    dispatch(fetchNotifications());
  }
}, [dispatch, isAuthenticated]);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm bg-white">
      <div className="container-fluid px-4 py-2">
<div
  className="navbar-brand fw-bold text-primary fs-3"
  style={{ cursor: "pointer" }}
  onClick={() => navigate(isAuthenticated ? "/home" : "/dashboard")}
>
  SkillExchange
</div>

        {/* SEARCH - Desktop */}
        <div className="d-none d-md-flex mx-4 position-relative" style={{ maxWidth: "400px", width: "100%" }}>
          <FiSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary" />
<input
  type="text"
  placeholder="Search skills, users..."
  className="form-control rounded-pill ps-5"
  aria-label="Search"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>
{query && searchResults.length > 0 && (
  <div className="position-absolute bg-white shadow rounded w-100 mt-1 z-3">
    {searchResults.map((user) => (
      <div
        key={user._id}
        className="p-2 d-flex align-items-center gap-2 hover-bg"
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigate(`/profile/${user._id}`);
          setQuery("");
        }}
      >
        <img
          src={user.profileImage || "/default.png"}
          alt=""
          width="35"
          height="35"
          className="rounded-circle"
        />
        <div>
          <div className="fw-semibold">{user.name}</div>
          <small className="text-muted">{user.skills?.join(", ")}</small>
        </div>
      </div>
    ))}
  </div>
)}
        </div>

        {/* RIGHT SIDE ACTIONS */}
        <div className="d-flex align-items-center gap-2">
          {/* Notification Bell */}
<div className="position-relative">
  <button
    className="btn btn-link text-secondary position-relative p-2 rounded-circle"
    onClick={() => setOpenNotif(!openNotif)}
  >
    <FiBell size={20} />

    {unreadCount > 0 && (
      <span
        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
        style={{ fontSize: "10px" }}
      >
        {unreadCount}
      </span>
    )}
  </button>

  {/* 🔥 DROPDOWN */}
  {openNotif && (
    <div
      className="position-absolute end-0 mt-2 bg-white shadow rounded"
      style={{ width: "300px", zIndex: 999 }}
    >
      <div className="p-2 border-bottom fw-semibold">
        Notifications
      </div>

      {notifications.length === 0 ? (
        <div className="p-3 text-muted text-center">
          No notifications
        </div>
      ) : (
        notifications.map((n) => (
          <div
            key={n._id}
            className={`p-2 border-bottom ${
              !n.isRead ? "bg-light" : ""
            }`}
            style={{ cursor: "pointer" }}
            onClick={() => {
              dispatch(markAsRead(n._id));
            }}
          >
            <div className="small">{n.message}</div>
          </div>
        ))
      )}
    </div>
  )}
</div>

          {/* Theme Toggle */}
          <button
            className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
            onClick={toggleTheme}
            style={{ width: "38px", height: "38px" }}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

{isAuthenticated ? (
  // ✅ Logged in → Show Profile
  <button
    className="btn btn-outline-primary rounded-pill px-4 d-none d-md-flex align-items-center gap-2"
    onClick={() => setSidebarOpen(true)}
  >
    <FiUser size={18} />
    <span>{user?.name || "Profile"}</span>
  </button>
) : (
  // ❌ Not logged in → Show Login & Register
  <div className="d-none d-md-flex gap-2">
    <Link to="/login" className="btn btn-outline-primary rounded-pill px-3">
      Sign In
    </Link>
    <Link to="/register" className="btn btn-primary rounded-pill px-3">
      Sign Up
    </Link>
  </div>
)}

          {/* Hamburger Menu - Mobile */}
          <button
            className="btn btn-outline-secondary rounded-circle p-2 d-md-none"
            onClick={() => setSidebarOpen(true)}
            style={{ width: "38px", height: "38px" }}
            aria-label="Menu"
          >
            <FiMenu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="d-md-none px-3 pb-3">
        <div className="position-relative">
          <FiSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary" />
          <input
            type="text"
            placeholder="Search skills, users..."
            className="form-control rounded-pill ps-5"
            aria-label="Search"
          />
        </div>
      </div>
    </nav>
  );
}