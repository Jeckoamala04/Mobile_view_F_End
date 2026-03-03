import React from 'react'
import { Routes, Route, useLocation, Link } from "react-router-dom";

 

function Footer() {

    const location = useLocation();

    // Split the pathname into segments
    const segments = location.pathname.split("/").filter(Boolean);

    // Map segments to variables
    const uri1 = segments[0] || null;
    const uri2 = segments[1] || null;
    const uri3 = segments[2] || null;
    const uri4 = segments[3] || null;
    const uri5 = segments[4] || null;


  return (
    <div>
        <p>&nbsp;</p>
                <p>&nbsp;</p>
                <p>&nbsp;</p>

      <div className="navbar-menu ">
        <ul className='me-1'>
            <li className={` ${uri4 === "mainmenu" || uri4 === "dashboard" ? "active" : ""}`}>
                <Link to="/admin/realestatemang/mainmenu" className="menu-link">
                <a>
                    <div className="icon">
                    <i className="bi bi-house-door fs_28"></i>
                    </div>
                    <h5>Home</h5>
                </a>
                </Link>
            </li>

            <li className={` ${uri4 === "properties" ? "active" : ""}`}>
               <Link to="/admin/realestatemang/properties/listproperties" > 
                <a>
                    <div className="icon">
                    <div className="position-relative d-inline-block">
                        <i className="bi bi-bounding-box fs-28 "></i>  
                        <i className="bi bi-geo-alt fs-20 position-absolute top-50 start-182 translate-middle"></i>  
                    </div>
                    </div>
                    <h5>Properties</h5>
                </a>
                </Link>    
            </li>

            

            <li className={` ${uri4 === "finance" ? "active" : ""}`}>
            <Link to="/admin/realestatemang/finance/menu" > 

                
                <a>

                    <div className="icon">
                         <i className="bi bi-cash-stack fs_28"></i>
                         
                    </div>
                    <h5>Finance</h5>
                </a>
                </Link>
            </li>

            <li className={` ${uri4 === "setting" ? "active" : ""}`}>
            <Link to="/admin/realestatemang/setting/menus" > 
                    <div className="icon">
                    <i className="bi bi-gear fs_28"></i>
                    </div>
                    <h5>Settings</h5>
                </Link>
            </li>
        </ul>
    </div>
    </div>
  )
}

export default Footer
