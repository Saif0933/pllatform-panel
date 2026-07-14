import React from 'react';
import { SearchIcon, BellIcon, HelpIcon, SettingsIcon, ChevronRightIcon } from '../common/Icons';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="breadcrumbs">
          <span className="breadcrumb-item">HRMS Admin</span>
          <ChevronRightIcon size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-item">Dashboard</span>
          <ChevronRightIcon size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-item active">Analytics Overview</span>
        </div>
      </div>

      <div className="header-right">
        <div className="search-container">
          <SearchIcon size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search data..."
            className="search-input"
          />
        </div>

        <div className="header-actions">
          <button className="header-action-btn relative">
            <BellIcon size={20} />
            <span className="notification-badge" />
          </button>
          <button className="header-action-btn">
            <HelpIcon size={20} />
          </button>
          <button className="header-action-btn">
            <SettingsIcon size={20} />
          </button>
        </div>

        <div className="profile-container">
          <div className="profile-info">
            <span className="profile-name">Alex Rivera</span>
            <span className="profile-role">SUPER ADMIN</span>
          </div>
          <div className="profile-avatar">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face&q=80"
              alt="Alex Rivera"
              className="avatar-image"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
