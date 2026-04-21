// components/FloatingMenu.js
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FiUser,
  FiUsers,
  FiInbox,
  FiHome,
  FiSettings,
  FiMessageCircle,
} from "react-icons/fi";

export default function FloatingMenu() {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const menuItems = [
    // { icon: FiHome, path: "/", label: "Home" },
    { icon: FiUser, path: "/profile", label: "Profile" },
    { icon: FiInbox, path: "/Notification/all", label: "Notifications" },
    { icon: FiUsers, path: "/explore", label: "Explore People" },
    { icon: FiInbox, path: "/requests/all", label: "Requests" },
    { icon: FiMessageCircle, path: "/messages", label: "Messages" },
    { icon: FiSettings, path: "/settings", label: "Settings" },
  ];

  return (
    <div className="fmsidebar">
      <div className="fmsidebar-container">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="fmsidebar-item-wrapper"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <button
                onClick={() => navigate(item.path)}
                className="fmsidebar-btn"
              >
                <Icon size={20} />
              </button>
              {hoveredIndex === i && (
                <div className="fmsidebar-tooltip">
                  {item.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}