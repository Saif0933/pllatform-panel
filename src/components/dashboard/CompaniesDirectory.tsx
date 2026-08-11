import React, { useState } from 'react';
import type {
    CompanyClient,
    CreateCompanyInput,
    UpdateCompanyInput
} from '../../api/hook/useCompaniesDirectory';
import {
    useCompaniesQuery,
    useCreateCompanyMutation,
    useDeleteCompanyMutation,
    useUpdateCompanyMutation
} from '../../api/hook/useCompaniesDirectory';
import {
    AtomIcon,
    BriefcaseIcon,
    BuildingIcon,
    LeafIcon,
    LightningIcon,
    MoreVerticalIcon,
    PayrollIcon,
    PlusIcon,
    SearchIcon,
    ShieldIcon
} from '../common/Icons';

export const CompaniesDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<CompanyClient | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Add Form State
  const [formData, setFormData] = useState<CreateCompanyInput>({
    name: '',
    industry: '',
    employeeCount: 0,
    licenseTier: 'Starter',
    status: 'Active',
    contactEmail: '',
    adminName: '',
    adminEmail: '',
    adminPassword: ''
  });

  // Edit Form State
  const [editFormData, setEditFormData] = useState<UpdateCompanyInput>({
    name: '',
    industry: '',
    employeeCount: 0,
    licenseTier: 'Starter',
    status: 'Active',
    contactEmail: ''
  });

  const queryParams = {
    search: searchTerm || undefined,
    status: filterStatus !== 'All' ? filterStatus : undefined
  };

  const { data: companies = [], isLoading, isError, error } = useCompaniesQuery(queryParams);
  const createMutation = useCreateCompanyMutation();
  const updateMutation = useUpdateCompanyMutation();
  const deleteMutation = useDeleteCompanyMutation();

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert(null);
    }, 4000);
  };

  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync(formData);
      setIsAddModalOpen(false);
      showAlert('success', 'Client company created successfully!');
      setFormData({
        name: '',
        industry: '',
        employeeCount: 0,
        licenseTier: 'Starter',
        status: 'Active',
        contactEmail: '',
        adminName: '',
        adminEmail: '',
        adminPassword: ''
      });
    } catch (err: any) {
      console.error('Failed to create client company:', err);
      showAlert('error', err.response?.data?.message || err.message || 'Failed to create client company');
    }
  };

  const handleOpenEditModal = (company: CompanyClient) => {
    setEditingCompany(company);
    setEditFormData({
      name: company.name,
      industry: company.industry,
      employeeCount: company.employeeCount,
      licenseTier: company.licenseTier,
      status: company.status,
      contactEmail: company.contactEmail
    });
    setActiveMenuId(null);
  };

  const handleUpdateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCompany) return;
    try {
      await updateMutation.mutateAsync({ id: editingCompany.id, data: editFormData });
      setEditingCompany(null);
      showAlert('success', 'Client company updated successfully!');
    } catch (err: any) {
      console.error('Failed to update company:', err);
      showAlert('error', err.response?.data?.message || err.message || 'Failed to update company');
    }
  };

  const handleDeleteCompany = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this client company?')) {
      try {
        await deleteMutation.mutateAsync(id);
        setActiveMenuId(null);
        showAlert('success', 'Company deleted successfully!');
      } catch (err: any) {
        console.error('Failed to delete company:', err);
        showAlert('error', err.response?.data?.message || err.message || 'Failed to delete company');
      }
    }
  };

  const getIconForCompany = (name: string, iconName?: string) => {
    switch (iconName?.toLowerCase()) {
      case 'shield':
        return <ShieldIcon size={20} />;
      case 'atom':
        return <AtomIcon size={20} />;
      case 'briefcase':
        return <BriefcaseIcon size={20} />;
      case 'payroll':
        return <PayrollIcon size={20} />;
      case 'leaf':
        return <LeafIcon size={20} />;
      case 'building':
      case 'buildingicon':
        return <BuildingIcon size={20} />;
      case 'lightning':
      default:
        return <LightningIcon size={20} />;
    }
  };

  return (
    <div className="directory-container">
      {alert && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '16px',
            backgroundColor: alert.type === 'success' ? '#dcfce7' : '#fee2e2',
            color: alert.type === 'success' ? '#15803d' : '#b91c1c',
            fontWeight: 500,
            fontSize: '14px'
          }}
        >
          {alert.message}
        </div>
      )}

      <div className="directory-header">
        <div className="directory-titles">
          <h1 className="directory-title">Platform Client Companies</h1>
          <p className="directory-subtitle">
            Directory of organizations actively utilizing your HRMS Core software license.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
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

      {isLoading ? (
        <div className="no-clients-state" style={{ padding: '60px 0' }}>
          <BuildingIcon size={48} className="text-gray-400" />
          <h3>Loading Client Directory...</h3>
          <p>Fetching active organizations from the platform repository.</p>
        </div>
      ) : isError ? (
        <div className="no-clients-state" style={{ padding: '60px 0' }}>
          <BuildingIcon size={48} className="text-gray-400" />
          <h3>Failed to Load Companies</h3>
          <p>{(error as Error)?.message || 'An error occurred while fetching companies.'}</p>
        </div>
      ) : (
        <div className="companies-grid">
          {Array.isArray(companies) && companies.map((company: CompanyClient) => (
            <div key={company.id} className="company-client-card" style={{ position: 'relative' }}>
              <div className="client-card-header">
                <div
                  className="client-logo-wrapper"
                  style={{
                    backgroundColor: company.iconBg || '#ede9fe',
                    color: company.iconColor || '#4f46e5'
                  }}
                >
                  {getIconForCompany(company.name, company.iconName)}
                </div>
                <div style={{ position: 'relative' }}>
                  <button
                    className="client-menu-btn"
                    onClick={() =>
                      setActiveMenuId(activeMenuId === company.id ? null : company.id)
                    }
                  >
                    <MoreVerticalIcon size={18} />
                  </button>

                  {activeMenuId === company.id && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: '100%',
                        backgroundColor: '#ffffff',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        borderRadius: '6px',
                        padding: '6px 0',
                        zIndex: 10,
                        minWidth: '130px'
                      }}
                    >
                      <button
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '8px 12px',
                          border: 'none',
                          background: 'none',
                          color: '#374151',
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                        onClick={() => handleOpenEditModal(company)}
                      >
                        Edit Company
                      </button>
                      <button
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '8px 12px',
                          border: 'none',
                          background: 'none',
                          color: '#dc2626',
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                        onClick={() => handleDeleteCompany(company.id)}
                      >
                        Delete Company
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="client-card-body">
                <h3 className="client-name">{company.name}</h3>
                <span className="client-industry">{company.industry}</span>

                <div className="client-details-list">
                  <div className="client-detail-item">
                    <span className="detail-label">Active Users:</span>
                    <span className="detail-value">{company.employeeCount?.toLocaleString() ?? 0}</span>
                  </div>
                  <div className="client-detail-item">
                    <span className="detail-label">License:</span>
                    <span className={`license-tier-badge ${(company.licenseTier || 'Starter').toLowerCase()}`}>
                      {company.licenseTier}
                    </span>
                  </div>
                  <div className="client-detail-item">
                    <span className="detail-label">Onboarded:</span>
                    <span className="detail-value">
                      {company.onboardedDate
                        ? new Date(company.onboardedDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })
                        : 'N/A'}
                    </span>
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
                <span className={`status-badge ${(company.status || 'Active').toLowerCase()}`}>
                  <span className="status-dot" />
                  <span>{(company.status || 'Active').toUpperCase()}</span>
                </span>
                <button
                  className="client-action-btn"
                  onClick={() => handleOpenEditModal(company)}
                >
                  Configure
                </button>
              </div>
            </div>
          ))}

          {companies.length === 0 && (
            <div className="no-clients-state">
              <BuildingIcon size={48} className="text-gray-400" />
              <h3>No Client Companies Found</h3>
              <p>No organizations matching your search filters are currently onboarded.</p>
            </div>
          )}
        </div>
      )}

      {/* Add Client Company Modal */}
      {isAddModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              width: '100%',
              maxWidth: '480px',
              padding: '24px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
              Add New Client Company
            </h2>
            <form onSubmit={handleCreateCompany}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Industry / Sector *
                </label>
                <input
                  type="text"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Contact Email *
                </label>
                <input
                  type="email"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                />
              </div>

              <div style={{ marginTop: '16px', marginBottom: '8px', borderTop: '1px solid #e5e7eb', paddingTop: '12px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#374151' }}>Super Admin Setup</span>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Admin Name *
                </label>
                <input
                  type="text"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  placeholder="e.g. John Doe"
                  value={formData.adminName || ''}
                  onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    Admin Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="search-input"
                    style={{ width: '100%' }}
                    placeholder="admin@company.com"
                    value={formData.adminEmail || ''}
                    onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    Admin Password *
                  </label>
                  <input
                    type="password"
                    required
                    className="search-input"
                    style={{ width: '100%' }}
                    placeholder="••••••••"
                    value={formData.adminPassword || ''}
                    onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    Active Users
                  </label>
                  <input
                    type="number"
                    className="search-input"
                    style={{ width: '100%' }}
                    value={formData.employeeCount}
                    onChange={(e) =>
                      setFormData({ ...formData, employeeCount: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    License Tier
                  </label>
                  <select
                    className="status-select"
                    style={{ width: '100%' }}
                    value={formData.licenseTier}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        licenseTier: e.target.value as CreateCompanyInput['licenseTier']
                      })
                    }
                  >
                    <option value="Starter">Starter</option>
                    <option value="Pro">Pro</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '20px' }}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? 'Saving...' : 'Add Company'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Configure / Edit Client Company Modal */}
      {editingCompany && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              width: '100%',
              maxWidth: '480px',
              padding: '24px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }}
          >
            <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
              Configure Client Company: {editingCompany.name}
            </h2>
            <form onSubmit={handleUpdateCompany}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={editFormData.name || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Industry / Sector *
                </label>
                <input
                  type="text"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={editFormData.industry || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, industry: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Contact Email *
                </label>
                <input
                  type="email"
                  required
                  className="search-input"
                  style={{ width: '100%' }}
                  value={editFormData.contactEmail || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, contactEmail: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    Active Users
                  </label>
                  <input
                    type="number"
                    className="search-input"
                    style={{ width: '100%' }}
                    value={editFormData.employeeCount ?? 0}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, employeeCount: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                    License Tier
                  </label>
                  <select
                    className="status-select"
                    style={{ width: '100%' }}
                    value={editFormData.licenseTier || 'Starter'}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        licenseTier: e.target.value as UpdateCompanyInput['licenseTier']
                      })
                    }
                  >
                    <option value="Starter">Starter</option>
                    <option value="Pro">Pro</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px' }}>
                  Account Status
                </label>
                <select
                  className="status-select"
                  style={{ width: '100%' }}
                  value={editFormData.status || 'Active'}
                  onChange={(e) =>
                    setEditFormData({
                      ...editFormData,
                      status: e.target.value as UpdateCompanyInput['status']
                    })
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Onboarding">Onboarding</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '20px' }}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setEditingCompany(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={updateMutation.isPending}
                >
                  {updateMutation.isPending ? 'Updating...' : 'Save Configuration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
