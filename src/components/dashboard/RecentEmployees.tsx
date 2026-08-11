import React from 'react';
import {
  MoreVerticalIcon,
  FilterIcon,
  SearchIcon,
  LightningIcon,
  BuildingIcon,
  PlusIcon
} from '../common/Icons';
import { useCompaniesQuery } from '../../api/hook/useCompaniesDirectory';

export const RecentEmployees: React.FC = () => {
  const { data: companies = [] } = useCompaniesQuery();

  // Dynamically map platform company client contacts into recent onboarding records
  const items = companies.map((comp) => ({
    id: comp.id,
    name: comp.contactEmail ? comp.contactEmail.split('@')[0].replace('.', ' ') : comp.name,
    email: comp.contactEmail || 'admin@company.com',
    avatar: comp.iconBg || '#ede9fe',
    employeeId: `#${comp.id.slice(0, 8).toUpperCase()}`,
    designation: `${comp.licenseTier} License Contact`,
    companyName: comp.name,
    joinedDate: comp.onboardedDate || 'N/A',
    status: comp.status.toUpperCase() as 'ACTIVE' | 'ONBOARDING' | 'SUSPENDED'
  }));

  return (
    <div className="employees-card">
      <div className="employees-header">
        <div className="employees-title-container">
          <h3 className="employees-title">Recent Client Contacts</h3>
          <p className="employees-subtitle">Overview of onboarded client accounts and administrators.</p>
        </div>
        <div className="employees-filters">
          <button className="filter-btn">
            <FilterIcon size={18} />
          </button>
          <div className="table-search-container">
            <SearchIcon size={16} className="table-search-icon" />
            <input
              type="text"
              placeholder="Filter list..."
              className="table-search-input"
            />
          </div>
        </div>
      </div>

      <div className="table-container-outer">
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280' }}>
            <BuildingIcon size={40} style={{ margin: '0 auto 12px', color: '#9ca3af' }} />
            <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#374151' }}>No Client Contacts Found</h4>
            <p style={{ fontSize: '13px', marginTop: '4px' }}>No company contacts are currently registered on the platform.</p>
          </div>
        ) : (
          <table className="employees-table">
            <thead>
              <tr>
                <th>CLIENT CONTACT</th>
                <th>ID & TIER</th>
                <th>COMPANY</th>
                <th>ONBOARDED DATE</th>
                <th>STATUS</th>
                <th className="text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {items.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <div className="emp-profile-cell">
                      <div
                        className="emp-avatar"
                        style={{
                          backgroundColor: emp.avatar,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          color: '#4f46e5',
                          textTransform: 'uppercase'
                        }}
                      >
                        {emp.name.charAt(0)}
                      </div>
                      <div className="emp-info">
                        <span className="emp-name" style={{ textTransform: 'capitalize' }}>{emp.name}</span>
                        <span className="emp-email">{emp.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="emp-designation-cell">
                      <span className="emp-id">{emp.employeeId}</span>
                      <span className="emp-designation">{emp.designation}</span>
                    </div>
                  </td>
                  <td>
                    <div className="emp-company-cell">
                      <span className="company-icon-wrapper"><LightningIcon size={16} /></span>
                      <span className="company-name">{emp.companyName}</span>
                    </div>
                  </td>
                  <td>
                    <span className="emp-joined-date">{emp.joinedDate}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${emp.status.toLowerCase()}`}>
                      <span className="status-dot" />
                      <span>{emp.status}</span>
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="actions-btn">
                      <MoreVerticalIcon size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="employees-footer">
        <span className="footer-pagination-text">Showing {items.length} client entries</span>
      </div>
    </div>
  );
};
