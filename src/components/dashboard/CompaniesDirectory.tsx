import React, { useState } from 'react';
import {
  SearchIcon,
  LightningIcon,
  ShieldIcon,
  AtomIcon,
  BriefcaseIcon,
  PayrollIcon,
  LeafIcon,
  PlusIcon,
  MoreVerticalIcon,
  BuildingIcon
} from '../common/Icons';

interface CompanyClient {
  id: string;
  name: string;
  industry: string;
  employeeCount: number;
  licenseTier: 'Enterprise' | 'Pro' | 'Starter';
  status: 'Active' | 'Onboarding' | 'Suspended';
  contactEmail: string;
  onboardedDate: string;
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
}

export const CompaniesDirectory: React.FC = () => {
  const initialCompanies: CompanyClient[] = [
    {
      id: '1',
      name: 'Nexus Tech Systems',
      industry: 'Technology',
      employeeCount: 1250,
      licenseTier: 'Enterprise',
      status: 'Active',
      contactEmail: 'admin@nexus.co',
      onboardedDate: 'Oct 24, 2023',
      icon: <LightningIcon size={20} />,
      iconColor: '#4f46e5',
      iconBg: '#ede9fe'
    },
    {
      id: '2',
      name: 'Vanguard Security',
      industry: 'Defense & Security',
      employeeCount: 850,
      licenseTier: 'Enterprise',
      status: 'Active',
      contactEmail: 'security@vanguard.org',
      onboardedDate: 'Oct 26, 2023',
      icon: <ShieldIcon size={20} />,
      iconColor: '#0f766e',
      iconBg: '#ccfbf1'
    },
    {
      id: '3',
      name: 'Quantum Solutions',
      industry: 'Consulting & Design',
      employeeCount: 420,
      licenseTier: 'Pro',
      status: 'Active',
      contactEmail: 'contact@quantum.io',
      onboardedDate: 'Oct 28, 2023',
      icon: <AtomIcon size={20} />,
      iconColor: '#2563eb',
      iconBg: '#dbeafe'
    },
    {
      id: '4',
      name: 'Global Logistics Inc.',
      industry: 'Supply Chain',
      employeeCount: 12400,
      licenseTier: 'Enterprise',
      status: 'Onboarding',
      contactEmail: 'ops@global-logistics.com',
      onboardedDate: 'Jul 14, 2026',
      icon: <BriefcaseIcon size={20} />,
      iconColor: '#059669',
      iconBg: '#d1fae5'
    },
    {
      id: '5',
      name: 'Apex Finance Group',
      industry: 'Investment Banking',
      employeeCount: 2100,
      licenseTier: 'Pro',
      status: 'Suspended',
      contactEmail: 'compliance@apexfinance.com',
      onboardedDate: 'Jan 15, 2024',
      icon: <PayrollIcon size={20} />,
      iconColor: '#dc2626',
      iconBg: '#fee2e2'
    },
    {
      id: '6',
      name: 'Aether Healthcare',
      industry: 'Biotech & Health',
      employeeCount: 640,
      licenseTier: 'Starter',
      status: 'Active',
      contactEmail: 'platform@aetherhc.org',
      onboardedDate: 'Mar 10, 2025',
      icon: <LeafIcon size={20} />,
      iconColor: '#d97706',
      iconBg: '#fef3c7'
    }
  ];

  const [companies, setCompanies] = useState<CompanyClient[]>(initialCompanies);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredCompanies = companies.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || c.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="directory-container">
      <div className="directory-header">
        <div className="directory-titles">
          <h1 className="directory-title">Platform Client Companies</h1>
          <p className="directory-subtitle">
            Directory of organizations actively utilizing your HRMS Core software license.
          </p>
        </div>
        <button className="btn btn-primary">
          <PlusIcon size={16} />
          <span>Add Client Company</span>
        </button>
      </div>

      <div className="directory-controls">
        <div className="search-container">
          <SearchIcon size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by company name or sector..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-dropdown-container">
          <label htmlFor="status-filter">Status:</label>
          <select
            id="status-filter"
            className="status-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Licenses</option>
            <option value="Active">Active</option>
            <option value="Onboarding">Onboarding</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div className="companies-grid">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="company-client-card">
            <div className="client-card-header">
              <div
                className="client-logo-wrapper"
                style={{ backgroundColor: company.iconBg, color: company.iconColor }}
              >
                {company.icon}
              </div>
              <button className="client-menu-btn">
                <MoreVerticalIcon size={18} />
              </button>
            </div>

            <div className="client-card-body">
              <h3 className="client-name">{company.name}</h3>
              <span className="client-industry">{company.industry}</span>

              <div className="client-details-list">
                <div className="client-detail-item">
                  <span className="detail-label">Active Users:</span>
                  <span className="detail-value">{company.employeeCount.toLocaleString()}</span>
                </div>
                <div className="client-detail-item">
                  <span className="detail-label">License:</span>
                  <span className={`license-tier-badge ${company.licenseTier.toLowerCase()}`}>
                    {company.licenseTier}
                  </span>
                </div>
                <div className="client-detail-item">
                  <span className="detail-label">Onboarded:</span>
                  <span className="detail-value">{company.onboardedDate}</span>
                </div>
                <div className="client-detail-item">
                  <span className="detail-label">Contact:</span>
                  <span className="detail-value email" title={company.contactEmail}>
                    {company.contactEmail}
                  </span>
                </div>
              </div>
            </div>

            <div className="client-card-footer">
              <span className={`status-badge ${company.status.toLowerCase()}`}>
                <span className="status-dot" />
                <span>{company.status.toUpperCase()}</span>
              </span>
              <button className="client-action-btn">Configure</button>
            </div>
          </div>
        ))}

        {filteredCompanies.length === 0 && (
          <div className="no-clients-state">
            <BuildingIcon size={48} className="text-gray-400" />
            <h3>No Client Companies Found</h3>
            <p>No organizations matching your search filters are currently onboarded.</p>
          </div>
        )}
      </div>
    </div>
  );
};
