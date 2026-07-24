import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { StatsSection } from './components/dashboard/StatsCard';
import { RevenueChart } from './components/dashboard/RevenueChart';
import { RecentActivity } from './components/dashboard/RecentActivity';
import { RecentEmployees } from './components/dashboard/RecentEmployees';
import { ActionCards } from './components/dashboard/ActionCards';
import { CompaniesDirectory } from './components/dashboard/CompaniesDirectory';
import { OrganizationForm } from './components/dashboard/OrganizationForm';
import { LoginScreen } from './components/auth/LoginScreen';
import { DownloadIcon, PlusIcon } from './components/common/Icons';
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('hrms_logged_in') === 'true';
  });
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('hrms_logged_in');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-container">
      {/* Sidebar on the left */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      {/* Main content on the right */}
      <main className="main-content">
        {/* Header bar */}
        <Header />

        {/* Dynamic Body Content */}
        <div className="dashboard-content">
          {activeTab === 'organization' ? (
            <OrganizationForm />
          ) : activeTab === 'companies' ? (
            <CompaniesDirectory />
          ) : (
            <>
              {/* Title Row */}
              <div className="title-section">
                <div className="title-text-container">
                  <h1 className="title-heading">System Intelligence</h1>
                  <p className="title-subtitle">
                    Real-time performance metrics and personnel insights across 12 countries.
                  </p>
                </div>
                <div className="title-buttons">
                  <button className="btn btn-secondary">
                    <DownloadIcon size={16} />
                    <span>Export Data</span>
                  </button>
                  <button className="btn btn-primary">
                    <PlusIcon size={16} />
                    <span>Generate Report</span>
                  </button>
                </div>
              </div>

              {/* Row 1: Stats Grid */}
              <StatsSection />

              {/* Row 2: Charts and Activities */}
              <div className="revenue-activity-section">
                <RevenueChart />
                <RecentActivity />
              </div>

              {/* Row 3: Recent Employees Table */}
              <RecentEmployees />

              {/* Row 4: bottom cards */}
              <ActionCards />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
