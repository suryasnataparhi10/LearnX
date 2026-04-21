// components/Sidebar.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  FiUser,
  FiUsers,
  FiInbox,
  FiSend,
  FiSettings,
  FiLogOut,
  FiX,
  FiHome,
  FiStar,
  FiMessageCircle
} from 'react-icons/fi';
import { logoutUser } from '../../features/auth/authSlice';

export default function Sidebar({ open, setOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleClose = () => setOpen(false);
  
const handleLogout = async () => {
  await dispatch(logoutUser());
  navigate("/dashboard");
};

  return (
    <>
      {/* BACKDROP */}
      <div
        className={`offcanvas-backdrop fade ${open ? 'show' : ''}`}
        style={{ display: open ? 'block' : 'none', zIndex: 1040 }}
        onClick={handleClose}
      />

      {/* MOBILE SIDEBAR - Offcanvas style */}
      <div
        className={`offcanvas offcanvas-start ${open ? 'show' : ''}`}
        tabIndex="-1"
        style={{
          visibility: open ? 'visible' : 'hidden',
          width: '280px',
          backgroundColor: 'var(--card-bg)',
          zIndex: 1045
        }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title text-primary fw-bold">Menu</h5>
          <button
            type="button"
            className="btn-close"
            onClick={handleClose}
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body p-0">
          <SidebarContent onItemClick={handleClose} onLogout={handleLogout} user={user} />
        </div>
      </div>
    </>
  );
}

function SidebarContent({ onItemClick, onLogout, user }) {
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: FiUser, label: 'My Profile', path: '/profile' },
    // { icon: FiHome, label: 'Dashboard', path: '/' },
    { icon: FiInbox, label: 'Notification', path: '/Notification/all', badge: 3 },
    { icon: FiUsers, label: 'Explore people', path: '/explore' },
    // { icon: FiStar, label: 'My Skills', path: '/skills' },
    { icon: FiInbox, label: 'Requests', path: '/requests/all', badge: 3 },
    // { icon: FiSend, label: 'Sent Requests', path: '/sent' },
    { icon: FiMessageCircle, label: 'Messages', path: '/messages', badge: 2 },
    { divider: true },
    { icon: FiSettings, label: 'Settings', path: '/settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onItemClick();
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <nav className="nav flex-column p-3">
      {/* User Profile Section */}
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom">
          <div 
            className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold" 
            style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}
          >
            {getUserInitials()}
          </div>
          <div className="flex-grow-1">
            <p className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>
              {user?.name || 'Guest User'}
            </p>
            <small className="text-secondary" style={{ fontSize: '0.75rem' }}>
              {user?.email || 'user@example.com'}
            </small>
          </div>
        </div>

        {/* User Stats */}
        <div className="row g-2 mb-3">
          <div className="col-6">
            <div className="bg-light rounded p-2 text-center" style={{ backgroundColor: 'var(--hover-bg)' }}>
              <small className="text-secondary d-block">Skills</small>
              <strong className="fs-6" style={{ color: 'var(--text-primary)' }}>12</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="bg-light rounded p-2 text-center" style={{ backgroundColor: 'var(--hover-bg)' }}>
              <small className="text-secondary d-block">Connections</small>
              <strong className="fs-6" style={{ color: 'var(--text-primary)' }}>48</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      {menuItems.map((item, idx) => {
        if (item.divider) {
          return <hr key={idx} className="my-2" style={{ borderColor: 'var(--border-color)' }} />;
        }
        const Icon = item.icon;
        return (
          <button
            key={idx}
            className="btn btn-link text-start text-decoration-none py-2 px-3 rounded-3 mb-1 d-flex align-items-center gap-3"
            style={{ 
              transition: 'all 0.2s',
              color: 'var(--text-primary)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--hover-bg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            onClick={() => handleNavigation(item.path)}
          >
            <Icon size={20} style={{ color: 'var(--text-secondary)' }} />
            <span className="flex-grow-1">{item.label}</span>
            {item.badge && (
              <span className="badge bg-primary rounded-pill">{item.badge}</span>
            )}
          </button>
        );
      })}

      <hr className="my-2" style={{ borderColor: 'var(--border-color)' }} />

      {/* Logout Button */}
      <button
        className="btn btn-link text-start text-decoration-none py-2 px-3 rounded-3 mb-1 d-flex align-items-center gap-3 text-danger"
        style={{ transition: 'all 0.2s' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
        onClick={onLogout}
      >
        <FiLogOut size={20} />
        <span className="flex-grow-1">Logout</span>
      </button>
    </nav>
  );
}