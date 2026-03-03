import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [showMenu, setShowMenu] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const popoverRef = useRef(null);

  // Toggle Sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  // Close Sidebar when clicking outside
  const closeSidebar = (e) => {
    if (e.target.id === "sidebarOverlay") {
      setSidebarOpen(false);
    }
  };

  // Toggle Popover
  const togglePopover = () => {
    setShowMenu(!showMenu);
  };

  // Close Popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  return (
    <>
      {/* Header Section */}
      <header className="header px-0">
        <div className="custom-container me-1">
          <div className="head-content">
            {/* Sidebar Toggle Button */}
            <button className="sidebar-btn" onClick={toggleSidebar}>
              <i className="bi bi-list"></i>
            </button>

            <a href="location.html" className="header-location">
              <div className="location-icon">
                <img
                  src={`${import.meta.env.BASE_URL}assets/img/favicon.png`}
                  className="img-fluid admin_logo lw_lh"
                  alt="logo"
                />
              </div>
              <div className="location-content">
                <div className="d-flex align-items-center gap-1">
                  <h6>Mangalam</h6>
                  <i className="iconsax d-arrow" data-icon="chevron-down"></i>
                </div>
                <h5>RealEstate</h5>
              </div>
            </a>

            {/* Popover Menu */}
            <div className="d-flex align-items-center gap-2 position-relative">
              <button
                className="btn p-0 border-0"
                onClick={togglePopover}
                ref={popoverRef}
              >
                <a>
                  <i className="bi bi-list"></i>
                </a>
              </button>

              <a href="notification.html">
                <i className="bi bi-bell"></i>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Global Popover Overlay */}
      {showMenu &&
        <div className="global-overlay" onClick={() => setShowMenu(false)}></div>}

      {/* Popover Content */}
      {showMenu && (
        <div className="popover-global" ref={popoverRef}>
          {/* Popover Arrow (Angle) */}
          <div className="popover-angle on-top"></div>

          {/* Close Button at the Corner */}
          <button className="btnclose" onClick={() => setShowMenu(false)}>✖</button>

          <ul className="list-unstyled m-0">
            <li className="p-2">
              <Link to="/admin/realestatemang/setting/menus" className="text-decoration-none text-dark">
                My Profile
              </Link>
            </li>
            <li className="p-2">
              <Link to="/admin/realestatemang/setting/menus" className="text-decoration-none text-dark">
                Settings
              </Link>
            </li>
            <li className="p-2">
              <Link to="/mob" className="text-decoration-none text-dark">
                Logout
              </Link>
            </li>
          </ul>
        </div>

      )}

      {/* Sidebar Overlay */}
      {isSidebarOpen && <div id="sidebarOverlay" className="sidebar-overlay" onClick={closeSidebar}></div>}

      {/* Sidebar Popover Menu */}
      <div className={`sidebar-popover ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <button className="btn-close text-dark" onClick={toggleSidebar}></button>
        </div>
        <ul className="list-unstyled">
          <li>
            <Link to="/admin/realestatemang/dashboard">
              <i className=" bi bi-speedometer2 fs-5 text-danger"></i>
              <spam className="fs-5 p-2">Dashboard</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/properties/listproperties">
              <i className="bi bi-bounding-box fs-5 text-primary"></i>
              <i className="bi bi-geo-alt fs-5 text-danger position-absolute  pt-4 translate-middle"></i>

              <spam className="fs-5 p-2 ms-1">Properties</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/finance/menu">
              <i className="bi bi-cash-stack fs-5 text-success"></i>
              <spam className="fs-5 p-2">Finance</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/plot/listplot">
              <i className="bi bi-map fs-5 text-warning"></i>
              <spam className="fs-5 p-2">Plots</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/customer/listcustomer">
              <i className="bi bi-people fs-5 text-info"></i>
              <spam className="fs-5 p-2">Customers</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/visiters/listvisit">
            
              <i className="bi bi-person-lines-fill fs-5 text-secondary"></i>
              <spam className="fs-5 p-2">Visiters</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/brokers/listbroker">
              <i className="bi bi-person-badge fs-5 text-danger"></i>
              <spam className="fs-5 p-2">Brokers</spam>
            </Link>
          </li>
          <li>
            <Link to="/admin/realestatemang/setting/menus">
              <i className="bi bi-gear fs-5 text-primary"></i>
              <spam className="fs-5 p-2 ">User Mang</spam>
            </Link>
          </li>
        </ul>
      </div>


    </>
  );
}

export default Header;
