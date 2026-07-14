import React from 'react';
import {
  MoreVerticalIcon,
  FilterIcon,
  SearchIcon,
  LightningIcon,
  ShieldIcon,
  AtomIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon
} from '../common/Icons';

interface Employee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  employeeId: string;
  designation: string;
  companyName: string;
  companyIcon: React.ReactNode;
  joinedDate: string;
  status: 'ACTIVE' | 'ONBOARDING';
}

export const RecentEmployees: React.FC = () => {
  const employees: Employee[] = [
    {
      id: '1',
      name: 'Marcus Holloway',
      email: 'm.holloway@nexus.co',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face&q=80',
      employeeId: '#HR-9082',
      designation: 'Senior Cloud Architect',
      companyName: 'Nexus Tech Systems',
      companyIcon: <LightningIcon size={16} />,
      joinedDate: 'Oct 24, 2023',
      status: 'ACTIVE'
    },
    {
      id: '2',
      name: 'Elara Vance',
      email: 'e.vance@vanguard.org',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face&q=80',
      employeeId: '#HR-9085',
      designation: 'Strategic Lead',
      companyName: 'Vanguard Security',
      companyIcon: <ShieldIcon size={16} />,
      joinedDate: 'Oct 26, 2023',
      status: 'ONBOARDING'
    },
    {
      id: '3',
      name: 'Julian Thorne',
      email: 'j.thorne@quantum.io',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&q=80',
      employeeId: '#HR-9088',
      designation: 'UX Designer',
      companyName: 'Quantum Solutions',
      companyIcon: <AtomIcon size={16} />,
      joinedDate: 'Oct 28, 2023',
      status: 'ACTIVE'
    }
  ];

  return (
    <div className="employees-card">
      <div className="employees-header">
        <div className="employees-title-container">
          <h3 className="employees-title">Recent Employees</h3>
          <p className="employees-subtitle">A bird's eye view of the latest 5 onboardings.</p>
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
        <table className="employees-table">
          <thead>
            <tr>
              <th>EMPLOYEE NAME</th>
              <th>ID & DESIGNATION</th>
              <th>COMPANY</th>
              <th>JOINED DATE</th>
              <th>STATUS</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <div className="emp-profile-cell">
                    <img src={emp.avatar} alt={emp.name} className="emp-avatar" />
                    <div className="emp-info">
                      <span className="emp-name">{emp.name}</span>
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
                    <span className="company-icon-wrapper">{emp.companyIcon}</span>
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

        {/* Floating Action Button (FAB) positioned overlapping the right side */}
        <button className="table-fab">
          <PlusIcon size={22} />
        </button>
      </div>

      <div className="employees-footer">
        <span className="footer-pagination-text">Showing 3 of 4,500 employees</span>
        <div className="pagination-controls">
          <button className="pagination-btn">
            <ChevronLeftIcon size={16} />
          </button>
          <button className="pagination-btn">
            <ChevronRightIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
