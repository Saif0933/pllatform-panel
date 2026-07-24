import React, { useState, useEffect } from 'react';
import { BuildingIcon } from '../common/Icons';
import {
  useOrganizationsQuery,
  useCreateOrganizationMutation,
  useUpdateOrganizationMutation,
  useDeleteOrganizationMutation,
} from '../../api/hook/useOrganizations';

export const OrganizationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    password: '',
    legalName: '',
    companyCode: '',
    logoUrl: '',
    companyType: 'PRIVATE' as 'PRIVATE' | 'PUBLIC' | 'LLP' | 'PARTNERSHIP',
    industry: '',
    businessCategory: '',
    description: '',
    website: '',
    email: '',
    mobileNumber: '',
    landlineNumber: '',
    foundedDate: '',
    pan: '',
    tan: '',
    gst: '',
    cin: '',
    msme: '',
    iec: '',
    registrationNumber: '',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
    // Address fields
    country: '',
    state: '',
    city: '',
    district: '',
    area: '',
    street: '',
    buildingName: '',
    floor: '',
    landmark: '',
    pincode: '',
    latitude: '',
    longitude: '',
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeFormTab, setActiveFormTab] = useState<'profile' | 'identifiers' | 'contact' | 'address'>('profile');
  const [selectedOrgId, setSelectedOrgId] = useState<string>('');

  // Fetch all organizations (up to 100)
  const { data, isLoading, isError, error } = useOrganizationsQuery(1, 100);
  const organizations = data?.organizations || [];

  // Find currently selected organization
  const existingOrg = organizations.find(org => org.id === selectedOrgId);

  const createMutation = useCreateOrganizationMutation();
  const updateMutation = useUpdateOrganizationMutation();
  const deleteMutation = useDeleteOrganizationMutation();

  // Set default selected organization when data loads
  useEffect(() => {
    if (organizations.length > 0) {
      if (!selectedOrgId) {
        setSelectedOrgId(organizations[0].id);
      }
    } else {
      if (selectedOrgId !== 'new') {
        setSelectedOrgId('new');
      }
    }
  }, [organizations.length, selectedOrgId]);

  // Clear or prefill form when selected organization changes
  useEffect(() => {
    if (selectedOrgId === 'new') {
      setFormData({
        name: '',
        password: '',
        legalName: '',
        companyCode: '',
        logoUrl: '',
        companyType: 'PRIVATE',
        industry: '',
        businessCategory: '',
        description: '',
        website: '',
        email: '',
        mobileNumber: '',
        landlineNumber: '',
        foundedDate: '',
        pan: '',
        tan: '',
        gst: '',
        cin: '',
        msme: '',
        iec: '',
        registrationNumber: '',
        status: 'ACTIVE',
        country: '',
        state: '',
        city: '',
        district: '',
        area: '',
        street: '',
        buildingName: '',
        floor: '',
        landmark: '',
        pincode: '',
        latitude: '',
        longitude: '',
      });
    } else if (existingOrg) {
      setFormData({
        name: existingOrg.name || '',
        password: (existingOrg as any).password || '',
        legalName: existingOrg.legalName || '',
        companyCode: existingOrg.code || '',
        logoUrl: existingOrg.logoUrl || '',
        companyType: existingOrg.type || 'PRIVATE',
        industry: existingOrg.industry || '',
        businessCategory: existingOrg.businessCategory || '',
        description: existingOrg.description || '',
        website: existingOrg.website || '',
        email: existingOrg.email || '',
        mobileNumber: existingOrg.mobileNumber || '',
        landlineNumber: existingOrg.landlineNumber || '',
        foundedDate: existingOrg.foundedDate ? existingOrg.foundedDate.split('T')[0] : '',
        pan: existingOrg.pan || '',
        tan: existingOrg.tan || '',
        gst: existingOrg.gst || '',
        cin: existingOrg.cin || '',
        msme: existingOrg.msme || '',
        iec: existingOrg.iec || '',
        registrationNumber: existingOrg.registrationNumber || '',
        status: existingOrg.status || 'ACTIVE',
        country: existingOrg.address?.country || '',
        state: existingOrg.address?.state || '',
        city: existingOrg.address?.city || '',
        district: existingOrg.address?.district || '',
        area: existingOrg.address?.area || '',
        street: existingOrg.address?.street || '',
        buildingName: existingOrg.address?.buildingName || '',
        floor: existingOrg.address?.floor || '',
        landmark: existingOrg.address?.landmark || '',
        pincode: existingOrg.address?.pincode || '',
        latitude: existingOrg.address?.latitude ? String(existingOrg.address.latitude) : '',
        longitude: existingOrg.address?.longitude ? String(existingOrg.address.longitude) : '',
      });
    }
  }, [selectedOrgId, existingOrg?.id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Map form inputs to backend payload schemas
    const payload = {
      name: formData.name,
      password: formData.password || undefined,
      legalName: formData.legalName || undefined,
      code: formData.companyCode || undefined,
      logoUrl: formData.logoUrl || undefined,
      type: formData.companyType,
      industry: formData.industry || undefined,
      businessCategory: formData.businessCategory || undefined,
      description: formData.description || undefined,
      website: formData.website || undefined,
      email: formData.email || undefined,
      mobileNumber: formData.mobileNumber || undefined,
      landlineNumber: formData.landlineNumber || undefined,
      foundedDate: formData.foundedDate ? new Date(formData.foundedDate).toISOString() : undefined,
      pan: formData.pan || undefined,
      tan: formData.tan || undefined,
      gst: formData.gst || undefined,
      cin: formData.cin || undefined,
      msme: formData.msme || undefined,
      iec: formData.iec || undefined,
      registrationNumber: formData.registrationNumber || undefined,
      status: formData.status,
      address: {
        country: formData.country || undefined,
        state: formData.state || undefined,
        city: formData.city || undefined,
        district: formData.district || undefined,
        area: formData.area || undefined,
        street: formData.street || undefined,
        buildingName: formData.buildingName || undefined,
        floor: formData.floor || undefined,
        landmark: formData.landmark || undefined,
        pincode: formData.pincode || undefined,
        latitude: formData.latitude || undefined,
        longitude: formData.longitude || undefined,
      },
    };

    const onSuccess = (response: any) => {
      setToastMessage(selectedOrgId !== 'new' ? 'Organization updated successfully!' : 'Organization created successfully!');
      setTimeout(() => setToastMessage(null), 4000);
      if (selectedOrgId === 'new' && response?.id) {
        setSelectedOrgId(response.id);
      }
    };

    const onError = (err: any) => {
      const errorMsg = err.response?.data?.message || err.message || 'An error occurred';
      setToastMessage(`Error: ${errorMsg}`);
      setTimeout(() => setToastMessage(null), 5000);
    };

    if (selectedOrgId !== 'new' && existingOrg) {
      updateMutation.mutate(
        { id: existingOrg.id, data: payload },
        { onSuccess, onError }
      );
    } else {
      createMutation.mutate(payload, { onSuccess, onError });
    }
  };

  const handleDelete = () => {
    if (!existingOrg) return;
    if (!window.confirm(`Are you sure you want to delete "${existingOrg.name}"? This action cannot be undone.`)) {
      return;
    }

    deleteMutation.mutate(existingOrg.id, {
      onSuccess: () => {
        setToastMessage('Organization deleted successfully!');
        setTimeout(() => setToastMessage(null), 4000);
        // Find next org to select or switch to new
        const remainingOrgs = organizations.filter(o => o.id !== existingOrg.id);
        if (remainingOrgs.length > 0) {
          setSelectedOrgId(remainingOrgs[0].id);
        } else {
          setSelectedOrgId('new');
        }
      },
      onError: (err: any) => {
        const errorMsg = err.response?.data?.message || err.message || 'An error occurred';
        setToastMessage(`Error: ${errorMsg}`);
        setTimeout(() => setToastMessage(null), 5000);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="org-loading-state" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>Loading organization details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="org-error-state" style={{ padding: '40px', color: 'var(--color-danger-text)' }}>
        <h3>Failed to load organization settings</h3>
        <p>{(error as any)?.message || 'Please check your connection to the server.'}</p>
      </div>
    );
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="org-form-container">
      {/* Toast Alert */}
      {toastMessage && (
        <div className={`toast-alert ${toastMessage.startsWith('Error') ? 'error' : ''}`}>
          <svg className="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hidden File Input for Logo Selection */}
      <input
        type="file"
        id="logo-file-input"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const result = event.target?.result as string;
              if (result) {
                setFormData(prev => ({ ...prev, logoUrl: result }));
              }
            };
            reader.readAsDataURL(file);
          }
        }}
      />

      <div className="org-form-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div className="org-header-left" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="org-avatar-upload">
            <div 
              className="org-avatar-preview" 
              style={{ cursor: 'pointer' }}
              title="Click to select logo file"
              onClick={() => document.getElementById('logo-file-input')?.click()}
            >
              {formData.logoUrl ? (
                <img src={formData.logoUrl} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              ) : (
                <BuildingIcon size={32} className="text-violet-600" />
              )}
            </div>
            <button 
              className="upload-avatar-btn" 
              type="button" 
              onClick={() => document.getElementById('logo-file-input')?.click()}
            >
              Change Logo
            </button>
          </div>
          <div className="org-header-titles">
            <h2 className="org-title">{formData.name || 'Setup New Organization'}</h2>
            <p className="org-subtitle">Manage and update your primary enterprise organization profiles.</p>
          </div>
        </div>

        {/* Dynamic Selector controls */}
        <div className="org-header-controls" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <select
            value={selectedOrgId}
            onChange={(e) => setSelectedOrgId(e.target.value)}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: '#fff',
              color: 'var(--text-primary)',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: '220px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)'
            }}
          >
            <option value="new">+ Create New Organization</option>
            {organizations.map(org => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>

          {selectedOrgId !== 'new' && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid #fee2e2',
                backgroundColor: '#fef2f2',
                color: '#ef4444',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#fee2e2';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#fef2f2';
              }}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          )}
        </div>
      </div>

      {/* Tabs navigation for neat organization of 20+ fields */}
      <div className="org-form-tabs" style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setActiveFormTab('profile')}
          className={`tab-btn ${activeFormTab === 'profile' ? 'active' : ''}`}
          style={{
            padding: '12px 16px',
            border: 'none',
            background: 'none',
            borderBottom: activeFormTab === 'profile' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeFormTab === 'profile' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Company Profile
        </button>
        <button
          type="button"
          onClick={() => setActiveFormTab('identifiers')}
          className={`tab-btn ${activeFormTab === 'identifiers' ? 'active' : ''}`}
          style={{
            padding: '12px 16px',
            border: 'none',
            background: 'none',
            borderBottom: activeFormTab === 'identifiers' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeFormTab === 'identifiers' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Identifiers & Tax
        </button>
        <button
          type="button"
          onClick={() => setActiveFormTab('contact')}
          className={`tab-btn ${activeFormTab === 'contact' ? 'active' : ''}`}
          style={{
            padding: '12px 16px',
            border: 'none',
            background: 'none',
            borderBottom: activeFormTab === 'contact' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeFormTab === 'contact' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Contact & Legal
        </button>
        <button
          type="button"
          onClick={() => setActiveFormTab('address')}
          className={`tab-btn ${activeFormTab === 'address' ? 'active' : ''}`}
          style={{
            padding: '12px 16px',
            border: 'none',
            background: 'none',
            borderBottom: activeFormTab === 'address' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeFormTab === 'address' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Headquarters Address
        </button>
      </div>

      <form onSubmit={handleSubmit} className="org-form-body">
        
        {/* Tab 1: Company Profile */}
        {activeFormTab === 'profile' && (
          <>
            <div className="form-section-title">General Information</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Company Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. HRMS Core Ltd"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="legalName">Legal Company Name</label>
                <input
                  type="text"
                  id="legalName"
                  name="legalName"
                  value={formData.legalName}
                  onChange={handleInputChange}
                  placeholder="e.g. HRMS Core Private Limited"
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyCode">Company Code</label>
                <input
                  type="text"
                  id="companyCode"
                  name="companyCode"
                  value={formData.companyCode}
                  onChange={handleInputChange}
                  placeholder="e.g. HCL"
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyType">Company Type</label>
                <select
                  id="companyType"
                  name="companyType"
                  value={formData.companyType}
                  onChange={handleInputChange}
                >
                  <option value="PRIVATE">Private Limited</option>
                  <option value="PUBLIC">Public Limited</option>
                  <option value="LLP">Limited Liability Partnership (LLP)</option>
                  <option value="PARTNERSHIP">Partnership Firm</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="industry">Industry Sector</label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  placeholder="e.g. Technology & Software"
                />
              </div>

              <div className="form-group">
                <label htmlFor="businessCategory">Business Category</label>
                <input
                  type="text"
                  id="businessCategory"
                  name="businessCategory"
                  value={formData.businessCategory}
                  onChange={handleInputChange}
                  placeholder="e.g. B2B SaaS"
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Operation Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Admin Password {selectedOrgId === 'new' && <span style={{ color: '#ef4444' }}>*</span>}
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder={selectedOrgId === 'new' ? "Set password (min 6 chars)" : "Enter to update password"}
                  required={selectedOrgId === 'new'}
                />
              </div>
            </div>

            <div className="form-grid single-col">
              <div className="form-group">
                <label htmlFor="description">Company Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your organization's vision and core operations..."
                />
              </div>
            </div>
          </>
        )}

        {/* Tab 2: Identifiers & Tax Details */}
        {activeFormTab === 'identifiers' && (
          <>
            <div className="form-section-title">Government & Tax Identifiers</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="pan">PAN Number</label>
                <input
                  type="text"
                  id="pan"
                  name="pan"
                  value={formData.pan}
                  onChange={handleInputChange}
                  placeholder="10-digit Alphanumeric"
                />
              </div>

              <div className="form-group">
                <label htmlFor="tan">TAN Number</label>
                <input
                  type="text"
                  id="tan"
                  name="tan"
                  value={formData.tan}
                  onChange={handleInputChange}
                  placeholder="10-digit Alphanumeric"
                />
              </div>

              <div className="form-group">
                <label htmlFor="gst">GST Number</label>
                <input
                  type="text"
                  id="gst"
                  name="gst"
                  value={formData.gst}
                  onChange={handleInputChange}
                  placeholder="15-digit GSTIN"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cin">CIN Number</label>
                <input
                  type="text"
                  id="cin"
                  name="cin"
                  value={formData.cin}
                  onChange={handleInputChange}
                  placeholder="21-digit Corporate ID"
                />
              </div>

              <div className="form-group">
                <label htmlFor="msme">MSME Registration Number</label>
                <input
                  type="text"
                  id="msme"
                  name="msme"
                  value={formData.msme}
                  onChange={handleInputChange}
                  placeholder="UDYAM-XX-00-0000000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="iec">IEC Code (Import Export Code)</label>
                <input
                  type="text"
                  id="iec"
                  name="iec"
                  value={formData.iec}
                  onChange={handleInputChange}
                  placeholder="10-digit IEC"
                />
              </div>

              <div className="form-group">
                <label htmlFor="registrationNumber">Company Registration Number</label>
                <input
                  type="text"
                  id="registrationNumber"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  placeholder="Official Registration Certificate Number"
                />
              </div>
            </div>
          </>
        )}

        {/* Tab 3: Contact Details */}
        {activeFormTab === 'contact' && (
          <>
            <div className="form-section-title">Communication & Foundation</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="email">Official Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. corporate@company.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="mobileNumber">Mobile Number</label>
                <input
                  type="tel"
                  id="mobileNumber"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 9876543210"
                />
              </div>

              <div className="form-group">
                <label htmlFor="landlineNumber">Landline Number</label>
                <input
                  type="tel"
                  id="landlineNumber"
                  name="landlineNumber"
                  value={formData.landlineNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. 022 12345678"
                />
              </div>

              <div className="form-group">
                <label htmlFor="website">Website URL</label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="https://company.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="foundedDate">Founded Date</label>
                <input
                  type="date"
                  id="foundedDate"
                  name="foundedDate"
                  value={formData.foundedDate}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </>
        )}

        {/* Tab 4: Headquarters Address & Geolocation */}
        {activeFormTab === 'address' && (
          <>
            <div className="form-section-title">Primary Address Info</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="buildingName">Building Name</label>
                <input
                  type="text"
                  id="buildingName"
                  name="buildingName"
                  value={formData.buildingName}
                  onChange={handleInputChange}
                  placeholder="e.g. Tech Park, Phase II"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="floor">Floor / Suite</label>
                <input
                  type="text"
                  id="floor"
                  name="floor"
                  value={formData.floor}
                  onChange={handleInputChange}
                  placeholder="e.g. 4th Floor, Suite 402"
                />
              </div>

              <div className="form-group">
                <label htmlFor="street">Street Address</label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                  placeholder="e.g. MG Road / Main Street"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="area">Area / Locality</label>
                <input
                  type="text"
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  placeholder="e.g. Sector 5"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="landmark">Landmark</label>
                <input
                  type="text"
                  id="landmark"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleInputChange}
                  placeholder="e.g. Near Metro Station"
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="e.g. Mumbai"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="district">District</label>
                <input
                  type="text"
                  id="district"
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  placeholder="e.g. Thane"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="e.g. Maharashtra"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="country">Country</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  placeholder="e.g. India"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="pincode">Pincode / ZIP</label>
                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  placeholder="6-digit PIN / ZIP code"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="latitude">Latitude</label>
                <input
                  type="text"
                  id="latitude"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  placeholder="e.g. 19.0760"
                />
              </div>

              <div className="form-group">
                <label htmlFor="longitude">Longitude</label>
                <input
                  type="text"
                  id="longitude"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  placeholder="e.g. 72.8777"
                />
              </div>
            </div>
          </>
        )}

        <div className="org-form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              if (confirm('Are you sure you want to discard unsaved changes?')) {
                window.location.reload();
              }
            }}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            {isSaving ? 'Saving Changes...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
