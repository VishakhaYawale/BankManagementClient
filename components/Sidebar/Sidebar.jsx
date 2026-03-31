import { Link, useLocation } from "react-router-dom"
import React from "react"
import {useMediaQuery} from "react-responsive"
import { 
  HiOutlineHome, 
  HiOutlineArrowDownTray, 
  HiOutlinePaperAirplane, 
  HiOutlineClock,
  HiOutlineUserCircle 
} from "react-icons/hi2";
import "../Sidebar/Sidebar.css"



const Sidebar=()=>{

    const isMobile=useMediaQuery({query:"(max-width:768px)"})

    const location=useLocation()
    const active=location.pathname


    const menuItems=[{
      path:"/user/dashboard",label:"Home",icon:<HiOutlineHome/>},
      {path:"/user/profile",label:"Profile",icon:<HiOutlineUserCircle/>},
      {path:"/user/send",label:"Send",icon:<HiOutlinePaperAirplane/>},
      {path:"/user/deposit",label:"Deposit",icon:<HiOutlineArrowDownTray/>},
      {path:"/user/history",label:"History",icon:<HiOutlineClock/>},
    
    ]
    
    return (
    <>
      {!isMobile && (
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">N</div>
            <h2 className="sidebar-title">NexusBank</h2>
          </div>
          <nav className="sidebar-nav">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className="sidebar-link-wrapper">
                <div className={`sidebar-item ${active === item.path ? "active" : ""}`}>
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                </div>
              </Link>
            ))}
          </nav>
        </aside>
      )}

      
      {isMobile && (
        <div className="sidebar-mobile-container">
          <nav className="sidebar-mobile">
            {menuItems.map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`mobile-nav-item ${active === item.path ? "active" : ""}`}
              >
                <span className="mobile-icon">{item.icon}</span>
                <span className="mobile-label">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
          
      
    </>
  )
}

export default Sidebar