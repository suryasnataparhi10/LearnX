import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import FloatingMenu from "./FloatingMenu"; // ✅ NEW

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const showFooter =
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/home");

  // const showHeader =
  //   location.pathname === "/login" ||
  //   location.pathname === "/register";

  const isMainPage =
    location.pathname === "/home" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="d-flex flex-column min-vh-100">

      <Navbar setSidebarOpen={setSidebarOpen} />

      <div className="d-flex flex-grow-1 align-items-start">

        {/* SIDEBAR (UNCHANGED) */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* FLOATING MENU ONLY */}
        {!isMainPage && <FloatingMenu />}

        {/* MAIN CONTENT (FIXED ALIGNMENT) */}
        <main className="flex-grow-1 bg-light w-100">
          <div className="container-fluid p-0 m-0">
            <Outlet />
          </div>
        </main>

      </div>

      {showFooter && <Footer />}
    </div>
  );
}