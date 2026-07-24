import React from 'react';
import {
  DashboardIcon,
  CompaniesIcon,
  OrgVisualizerIcon,
  HelpIcon,
  LogoutIcon
} from '../common/Icons';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'companies', label: 'Companies', icon: CompaniesIcon },
    { id: 'organization', label: 'Organization', icon: OrgVisualizerIcon },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo-container">
        <div className="sidebar-logo-icon">
          {/* Briefcase/HRMS Logo matching image */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="14" x="3" y="6" rx="2" />
            <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            <line x1="8" x2="16" y1="11" y2="11" />
            <line x1="8" x2="16" y1="15" y2="15" />
          </svg>
        </div>
        <div className="sidebar-logo-text">
          <span className="sidebar-logo-title">HRMS Core</span>
          <span className="sidebar-logo-subtitle">Enterprise Admin</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} className="sidebar-nav-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-nav-item">
          <HelpIcon size={18} className="sidebar-nav-icon" />
          <span>Help Center</span>
        </button>
        <button onClick={onLogout} className="sidebar-nav-item logout">
          <LogoutIcon size={18} className="sidebar-nav-icon" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
