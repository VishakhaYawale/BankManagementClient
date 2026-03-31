import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Outlet } from "react-router-dom"
import { Row, Col } from "react-bootstrap"
import Navigation from "../Navigation/Navigation"
import Sidebar from "../Sidebar/Sidebar"
import "./PrivateRoute.css"

const PrivateRoute = () => {

  const [token, setToken] = useState(localStorage.getItem("token"))
  const navigate = useNavigate()

  useEffect(() => {

    const storedToken = localStorage.getItem("token")

    if (!storedToken) {
      navigate("/")
    } else {
      setToken(storedToken)
    }

  }, [navigate])

  if (!token) return null

  return (

    <div className="private-layout">
      <Navigation/>
      <div className="layout-body">
        
          <Sidebar/>
      

        <main className="main-content">
          <div className="content-inner">
            <Outlet/>
          </div>
        </main>
      </div>
    </div>

  )
}

export default PrivateRoute