import React, { useContext, useEffect, useState } from 'react';
import { Form, Dropdown } from 'react-bootstrap';
import { HiOutlineBell, HiOutlineAdjustments, HiOutlineCheckCircle } from "react-icons/hi";
import '../Notification/Notification.css';
import { AuthContext } from '../../context/authContext';
import axios from 'axios';

const NotificationDropdown = () => {
  const {notifications, notificationsEnabled, toggleNotifications } = useContext(AuthContext);
  //const {notifications,notificationsEnabled}=useContext(AuthContext)

 // const[notifications,setNotifications]=useState([])
  


  return (
    <Dropdown align="end">
      <Dropdown.Toggle as="div" className="icon-btn-wrapper">
        <button className="icon-btn" aria-label="Notifications">
          <HiOutlineBell size={22} />
          {notificationsEnabled && <span className="dot-indicator"></span>}
        </button>
      </Dropdown.Toggle>

      <Dropdown.Menu className="notification-menu shadow border-0">
        <div className="notification-header d-flex justify-content-between align-items-center">
          <h6 className="mb-0 fw-bold">Notifications</h6>
          <Form.Check 
            type="switch"
            id="notif-switch"
            checked={notificationsEnabled}
            onChange={toggleNotifications}
          />
        </div>

        <div className="notification-list">
          {!notificationsEnabled ? (
            <div className="p-4 text-center">
              <p className="text-muted small mb-0">Notifications are currently muted.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <Dropdown.Item key={n._id} className="notification-item">
                <div className="d-flex align-items-start">
                  <div className="notif-icon-circle me-3">
                    <HiOutlineCheckCircle className="text-success" size={18} />
                  </div>
                  <div>
                    <p className="notif-text mb-1">{n.message}</p>
                    <span className="notif-time">{new Date(n.date).toLocaleString()}</span>
                  </div>
                </div>
              </Dropdown.Item>
            ))
          )}
        </div>
        
        <Dropdown.Divider />
        <Dropdown.Item className="text-center py-2 text-primary small fw-bold">
          View All Activity
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default NotificationDropdown;