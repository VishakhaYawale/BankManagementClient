import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import axios from "axios"
import logo from "../../src/assets/bank.png"
import "../Navigation/Navigation.css"
import { NavLink } from "react-router-dom"
import { HiOutlineBell, HiOutlineLogout, HiOutlineChevronRight } from "react-icons/hi"
import { Dropdown, Form } from 'react-bootstrap';
import NotificationDropdown from "../Profile/Notification/Notification"

const Navigation = () => {
    const [userName, setUserName] = useState('')
    const location = useLocation()
    const navigate=useNavigate()

    const isDashboard = location.pathname === "/user/dashboard"
    const isProfile = location.pathname === "/user/profile"

    const handleLogout=()=>{
        localStorage.clear()
        navigate('/login')
    }

    useEffect(() => {
        const fetchUserProfile = async () => {
            const token = localStorage.getItem("token")

            try {
                const res = await axios.get("http://localhost:8001/api/auth/me", {
                    headers: { Authorization: `Bearer ${token}` }
                })
                setUserName(res.data.name)
            } catch (error) {
                console.error("Error fetching profile")
            }
        }
        fetchUserProfile()
    }, [])

    return (
       <nav className="navbar">
            <div className="navbar-wrapper">
                
                
                <div className="navbar-left">
                    <Link to="/user/dashboard" className="navbar-logo">
                        <div className="logo-box">
                            <img src={logo} alt="Bank logo" />
                        </div>
                        <span className="brand-text">Nexus<span>Bank</span></span>
                    </Link>

                    <div className="nav-links-group">
                        <NavLink to="/user/dashboard" className={({ isActive }) => isActive ? "nav-item-link active" : "nav-item-link"}>
                            Home
                        </NavLink>
                        <NavLink to="/user/profile" className={({ isActive }) => isActive ? "nav-item-link active" : "nav-item-link"}>
                            Account
                        </NavLink>
                    </div>
                </div>

                
                <div className="navbar-right">
                    <NotificationDropdown/>

                    <div className="user-info">
                        <div className="user-text">
                            <span className="user-label">Logged in as</span>
                            <span className="user-name">{userName || "User"}</span>
                        </div>
                        <Link to="/user/profile" className="avatar-link">
                            <div className="avatar-circle">
                                {userName ? userName.charAt(0).toUpperCase() : "U"}
                            </div>
                        </Link>
                    </div>

                    <div className="v-divider"></div>

                    <button className="logout-pill" onClick={handleLogout}>
                        <HiOutlineLogout size={18} />
                        <span>Logout</span>
                    </button>
                </div>
                
            </div>
        </nav>
    )
}

export default Navigation