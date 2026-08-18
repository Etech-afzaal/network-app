import React from 'react';
import { LayoutDashboard, Map, Mailbox, CarFront, Users, Building, FileText, BarChart2, Settings, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon-wrapper" style={{ border: 'none', background: 'transparent' }}>
          <img src="/logo-small.png" alt="Blink Ride" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
        <span className="logo-text">Blink Ride</span>
      </div>
      
      <div className="sidebar-profile">
        <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Profile" className="profile-img" />
        <div className="profile-info">
          <div className="profile-name">Junior Garcia</div>
          <div className="profile-role">Admin</div>
        </div>
      </div>
      
      <div className="sidebar-menu">
        <Link to="/dashboard" className={`menu-item ${location.pathname.includes('dashboard') ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link to="#" className="menu-item">
          <Map size={20} />
          <span>Fleet Map</span>
        </Link>
        <Link to="#" className="menu-item">
          <Mailbox size={20} />
          <span>Mailbox</span>
        </Link>
        <Link to="#" className="menu-item">
          <CarFront size={20} />
          <span>Vehicles</span>
        </Link>
        <Link to="#" className="menu-item">
          <Users size={20} />
          <span>Drivers</span>
        </Link>
        <Link to="#" className="menu-item">
          <Building size={20} />
          <span>Accounts</span>
        </Link>
        <Link to="#" className="menu-item">
          <FileText size={20} />
          <span>Billing & Invoices</span>
        </Link>
        <Link to="#" className="menu-item">
          <BarChart2 size={20} />
          <span>Reports</span>
        </Link>
      </div>

      <div className="sidebar-bottom">
        <Link to="#" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
        <Link to="/" className="menu-item text-danger">
          <LogOut size={20} />
          <span>Log Out</span>
        </Link>
      </div>
    </div>
  );
};
