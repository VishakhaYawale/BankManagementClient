import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NotificationDropdown from "../Profile/Notification/Notification";


export const AuthContext=createContext()

export const AuthProvider=({children})=>{

    const[user,setUser]=useState(null)
    const [notificationsEnabled,setNotificationsEnabled]=useState(false)
    const navigate=useNavigate()
    const [notifications, setNotifications] = useState([])

    useEffect(()=>{
        const token=localStorage.getItem('token')

        if(token){
            axios.get('http://localhost:8001/api/auth/me',{headers:{Authorization:`Bearer ${token}`}})
            .then((response)=>{
                setUser(response.data)
                fetchNotificationPreference(token)
                fetchNotifications()
        })
        .catch(()=>setUser(null))
        }
    },[])

    

const fetchNotifications = async () => {
  const token = localStorage.getItem("token");

  const res = await axios.get("http://localhost:8001/api/user/notifications", {
    headers: { Authorization: `Bearer ${token}` },
  });

  setNotifications(res.data.notifications || []);
};

    const fetchNotificationPreference=async(token)=>{
        try {
            const response=await axios.get('http://localhost:8001/api/user/notifications',{
                headers:{Authorization:`Bearer ${token}`}
            })
            setNotificationsEnabled(response.data.notificationEnabled)
        } catch (error) {
            console.error('Error fetching notification preferences',error)
        }
    }

    const login=(userData)=>{
        setUser(userData)
    }

    const handleLogout=()=>{
        localStorage.removeItem('token')
        navigate('/login')
    }

    const toggleNotifications=async ()=>{
        const token=localStorage.getItem('token')

        try {
            const response=await axios.post('http://localhost:8001/api/user/notifications/toggle',{},{headers:{Authorization:`Bearer ${token}`}})

            setNotificationsEnabled(response.data.notificationsEnabled)
            fetchNotifications()
        } catch (error) {
            console.log('Error toggling notifications:',error)
        }
    }

   return(
    <AuthContext.Provider value={{user,notifications,fetchNotifications,login,handleLogout,notificationsEnabled,toggleNotifications}}>{children}</AuthContext.Provider>
   )

}

