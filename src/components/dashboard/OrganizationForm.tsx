import React, { useState, useEffect } from 'react';
import { BuildingIcon } from '../common/Icons';
import {
  useOrganizationsQuery,
  useCreateOrganizationMutation,
  useUpdateOrganizationMutation,
  useDeleteOrganizationMutation,
} from '../../api/hook/useOrganizations';

export const OrganizationForm: React.FC = () => {
  const emptyFormState = {
    name: '',
    code: '',
    companyCode: '',
    legalName: '',
    logoUrl: '',
    description: '',
    landlineNumber: '',
    businessCategory: '',
    foundedDate: '',
    msme: '',
    iec: '',
    district: '',
    area: '',
    floor: '',
    landmark: '',
    latitude: '',
    longitude: '',
    email: '',
    password: '',
    phone: '',
    mobileNumber: '',
    website: '',
    industry: '',
    companyType: 'PRIVATE' as 'PRIVATE' | 'PUBLIC' | 'LLP' | 'PARTNERSHIP',
    gstNumber: '',
    gst: '',
    panNumber: '',
    pan: '',
    cinNumber: '',
    cin: '',
    tan: '',
    registrationNumber: '',
    addressLine1: '',
    street: '',
    addressLine2: '',
    buildingName: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
    pincode: '',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    employeeLimit: '',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
  };

  const sampleDefaultData = {
    name: 'TechNova Solutions Pvt Ltd',
    code: 'TNS003',
    companyCode: 'TNS003',
    legalName: 'TechNova Solutions Private Limited',
    logoUrl: 'https://example.com/uploads/technova-logo.png',
    description: 'A technology company providing cloud computing, enterprise software, digital transformation, AI, and business automation solutions.',
    landlineNumber: '01123456789',
    businessCategory: 'Information Technology',
    foundedDate: '2021-06-20',
    msme: 'UDYAM-DL-07-9876543',
    iec: '0512346789',
    district: 'New Delhi',
    area: 'Connaught Place',
    floor: '8th Floor',
    landmark: 'Near Rajiv Chowk Metro Station',
    latitude: '28.6328',
    longitude: '77.2197',
    email: 'info@technova.com',
    password: '987654321',
    phone: '9123456780',
    mobileNumber: '9123456780',
    website: 'https://technova.com',
    industry: 'Software Development',
    companyType: 'PRIVATE' as 'PRIVATE' | 'PUBLIC' | 'LLP' | 'PARTNERSHIP',
    gstNumber: '07ABCDE5678K1Z2',
    gst: '07ABCDE5678K1Z2',
    panNumber: 'ABCDE5678K',
    pan: 'ABCDE5678K',
    cinNumber: 'U72900DL2021PTC654321',
    cin: 'U72900DL2021PTC654321',
    tan: '',
    registrationNumber: 'REG2025003',
    addressLine1: 'Tower B, Tech Park',
    street: 'Tower B, Tech Park',
    addressLine2: '8th Floor, Block B',
    buildingName: '8th Floor, Block B',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    postalCode: '110001',
    pincode: '110001',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    employeeLimit: '400',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
  };

  const [formData, setFormData] = useState(sampleDefaultData);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeFormTab, setActiveFormTab] = useState<'profile' | 'identifiers' | 'contact' | 'address'>('profile');
  const [selectedOrgId, setSelectedOrgId] = useState<string>('new');

  const tabsList: Array<{ id: 'profile' | 'identifiers' | 'contact' | 'address'; label: string }> = [
    { id: 'profile', label: '1. Company Profile' },
    { id: 'identifiers', label: '2. Identifiers & Tax' },
    { id: 'contact', label: '3. Contact & Legal' },
    { id: 'address', label: '4. Headquarters Address' },
  ];

  const currentTabIndex = tabsList.findIndex(t => t.id === activeFormTab);
  const isLastStep = currentTabIndex === tabsList.length - 1;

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
      setFormData(sampleDefaultData);
      setActiveFormTab('profile');
    } else if (existingOrg) {
      setFormData({
        name: existingOrg.name || '',
        code: existingOrg.code || '',
        companyCode: existingOrg.code || '',
        password: (existingOrg as any).password || '',
        legalName: existingOrg.legalName || '',
        logoUrl: existingOrg.logoUrl || '',
        companyType: existingOrg.type || 'PRIVATE',
        industry: existingOrg.industry || '',
        businessCategory: existingOrg.businessCategory || '',
        description: existingOrg.description || '',
        website: existingOrg.website || '',
        email: existingOrg.email || '',
        phone: existingOrg.mobileNumber || '',
        mobileNumber: existingOrg.mobileNumber || '',
        landlineNumber: existingOrg.landlineNumber || '',
        foundedDate: existingOrg.foundedDate ? existingOrg.foundedDate.split('T')[0] : '',
        panNumber: existingOrg.pan || '',
        pan: existingOrg.pan || '',
        tan: existingOrg.tan || '',
        gstNumber: existingOrg.gst || '',
        gst: existingOrg.gst || '',
        cinNumber: existingOrg.cin || '',
        cin: existingOrg.cin || '',
        msme: existingOrg.msme || '',
        iec: existingOrg.iec || '',
        registrationNumber: existingOrg.registrationNumber || '',
        addressLine1: existingOrg.address?.street || '',
        street: existingOrg.address?.street || '',
        addressLine2: existingOrg.address?.buildingName || '',
        buildingName: existingOrg.address?.buildingName || '',
        country: existingOrg.address?.country || '',
        state: existingOrg.address?.state || '',
        city: existingOrg.address?.city || '',
        district: existingOrg.address?.district || '',
        area: existingOrg.address?.area || '',
        floor: existingOrg.address?.floor || '',
        landmark: existingOrg.address?.landmark || '',
        postalCode: existingOrg.address?.pincode || '',
        pincode: existingOrg.address?.pincode || '',
        latitude: existingOrg.address?.latitude ? String(existingOrg.address.latitude) : '',
        longitude: existingOrg.address?.longitude ? String(existingOrg.address.longitude) : '',
        timezone: (existingOrg as any).timezone || 'Asia/Kolkata',
        currency: (existingOrg as any).currency || 'INR',
        employeeLimit: String((existingOrg as any).employeeLimit || 400),
        status: existingOrg.status || 'ACTIVE',
      });
      setActiveFormTab('profile');
    }
  }, [selectedOrgId, existingOrg?.id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'code' ? { companyCode: value } : {}),
      ...(name === 'companyCode' ? { code: value } : {}),
      ...(name === 'phone' ? { mobileNumber: value } : {}),
      ...(name === 'mobileNumber' ? { phone: value } : {}),
      ...(name === 'panNumber' ? { pan: value } : {}),
      ...(name === 'pan' ? { panNumber: value } : {}),
      ...(name === 'gstNumber' ? { gst: value } : {}),
      ...(name === 'gst' ? { gstNumber: value } : {}),
      ...(name === 'cinNumber' ? { cin: value } : {}),
      ...(name === 'cin' ? { cinNumber: value } : {}),
      ...(name === 'addressLine1' ? { street: value } : {}),
      ...(name === 'street' ? { addressLine1: value } : {}),
      ...(name === 'addressLine2' ? { buildingName: value } : {}),
      ...(name === 'buildingName' ? { addressLine2: value } : {}),
      ...(name === 'postalCode' ? { pincode: value } : {}),
      ...(name === 'pincode' ? { postalCode: value } : {}),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Guard clause: Only save/onboard when user is on the 4th/last step (Headquarters Address)
    if (!isLastStep) {
      return;
    }

    // Map form inputs to backend payload schemas
    const payload: any = {
      name: formData.name,
      code: formData.code || formData.companyCode || undefined,
      legalName: formData.legalName || undefined,
      logoUrl: formData.logoUrl || undefined,
      type: formData.companyType,
      companyType: formData.companyType,
      industry: formData.industry || undefined,
      businessCategory: formData.businessCategory || undefined,
      description: formData.description || undefined,
      website: formData.website || undefined,
      email: formData.email || undefined,
      password: formData.password || undefined,
      phone: formData.phone || formData.mobileNumber || undefined,
      mobileNumber: formData.phone || formData.mobileNumber || undefined,
      landlineNumber: formData.landlineNumber || undefined,
      foundedDate: formData.foundedDate ? new Date(formData.foundedDate).toISOString() : undefined,
      pan: formData.panNumber || formData.pan || undefined,
      panNumber: formData.panNumber || formData.pan || undefined,
      tan: formData.tan || undefined,
      gst: formData.gstNumber || formData.gst || undefined,
      gstNumber: formData.gstNumber || formData.gst || undefined,
      cin: formData.cinNumber || formData.cin || undefined,
      cinNumber: formData.cinNumber || formData.cin || undefined,
      msme: formData.msme || undefined,
      iec: formData.iec || undefined,
      registrationNumber: formData.registrationNumber || undefined,
      addressLine1: formData.addressLine1 || formData.street || undefined,
      addressLine2: formData.addressLine2 || formData.buildingName || undefined,
      city: formData.city || undefined,
      state: formData.state || undefined,
      country: formData.country || undefined,
      postalCode: formData.postalCode || formData.pincode || undefined,
      district: formData.district || undefined,
      area: formData.area || undefined,
      floor: formData.floor || undefined,
      landmark: formData.landmark || undefined,
      latitude: formData.latitude || undefined,
      longitude: formData.longitude || undefined,
      timezone: formData.timezone || 'Asia/Kolkata',
      currency: formData.currency || 'INR',
      employeeLimit: formData.employeeLimit ? Number(formData.employeeLimit) : undefined,
      status: formData.status,
      address: {
        country: formData.country || undefined,
        state: formData.state || undefined,
        city: formData.city || undefined,
        district: formData.district || undefined,
        area: formData.area || undefined,
        street: formData.addressLine1 || formData.street || undefined,
        buildingName: formData.addressLine2 || formData.buildingName || undefined,
        floor: formData.floor || undefined,
        landmark: formData.landmark || undefined,
        pincode: formData.postalCode || formData.pincode || undefined,
        latitude: formData.latitude || undefined,
        longitude: formData.longitude || undefined,
      },
    };

    const onSuccess = (response: any) => {
      setToastMessage(
        selectedOrgId !== 'new'
          ? 'Organization updated successfully!'
          : `Organization "${payload.name}" onboarded & saved successfully! It is now visible in the Company Directory.`
      );
      setTimeout(() => setToastMessage(null), 6000);

      // Reset form to empty fields after save
      setFormData(emptyFormState);
      setActiveFormTab('profile');
    };

    const onError = (err: any) => {
      const errorMsg = err.response?.data?.message || err.message || 'An error occurred during onboarding';
      setToastMessage(`Error: ${errorMsg}`);
      setTimeout(() => setToastMessage(null), 6000);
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
            <p className="org-subtitle">Manage and onboard primary enterprise organization profiles.</p>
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
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          )}
        </div>
      </div>

      {/* 4 Step Tabs navigation */}
      <div className="org-form-tabs" style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '20px' }}>
        {tabsList.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveFormTab(tab.id)}
            className={`tab-btn ${activeFormTab === tab.id ? 'active' : ''}`}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: 'none',
              borderBottom: activeFormTab === tab.id ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeFormTab === tab.id ? 'var(--color-primary)' : 'var(--text-secondary)',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="org-form-body">
        
        {/* Step 1: Company Profile */}
        {activeFormTab === 'profile' && (
          <>
            <div className="form-section-title">General Information</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Company Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. TechNova Solutions Pvt Ltd"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="code">Company Code</label>
                <input
                  type="text"
                  id="code"
                  name="code"
                  value={formData.code || formData.companyCode}
                  onChange={handleInputChange}
                  placeholder="e.g. TNS003"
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
                  placeholder="e.g. TechNova Solutions Private Limited"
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
                <label htmlFor="industry">Industry Sector *</label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  placeholder="e.g. Software Development"
                  required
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
                  placeholder="e.g. Information Technology"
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
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="logoUrl">Logo URL / Upload File</label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input
                    type="text"
                    id="logoUrl"
                    name="logoUrl"
                    value={formData.logoUrl}
                    onChange={handleInputChange}
                    onClick={() => document.getElementById('logo-file-input')?.click()}
                    placeholder="Click here to select file or paste logo URL..."
                    title="Click to open file picker and upload image"
                    style={{ flex: 1, cursor: 'pointer' }}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => document.getElementById('logo-file-input')?.click()}
                    style={{ whiteSpace: 'nowrap', padding: '8px 14px', fontSize: '13px' }}
                  >
                    📁 Choose File
                  </button>
                </div>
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
                  placeholder="Describe your organization's vision and core software operations..."
                />
              </div>
            </div>
          </>
        )}

        {/* Step 2: Identifiers & Tax Details */}
        {activeFormTab === 'identifiers' && (
          <>
            <div className="form-section-title">Government & Tax Identifiers</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="gstNumber">GST Number</label>
                <input
                  type="text"
                  id="gstNumber"
                  name="gstNumber"
                  value={formData.gstNumber || formData.gst}
                  onChange={handleInputChange}
                  placeholder="e.g. 07ABCDE5678K1Z2"
                />
              </div>

              <div className="form-group">
                <label htmlFor="panNumber">PAN Number</label>
                <input
                  type="text"
                  id="panNumber"
                  name="panNumber"
                  value={formData.panNumber || formData.pan}
                  onChange={handleInputChange}
                  placeholder="e.g. ABCDE5678K"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cinNumber">CIN Number</label>
                <input
                  type="text"
                  id="cinNumber"
                  name="cinNumber"
                  value={formData.cinNumber || formData.cin}
                  onChange={handleInputChange}
                  placeholder="e.g. U72900DL2021PTC654321"
                />
              </div>

              <div className="form-group">
                <label htmlFor="registrationNumber">Registration Number</label>
                <input
                  type="text"
                  id="registrationNumber"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. REG2025003"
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
                  placeholder="e.g. UDYAM-DL-07-9876543"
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
                  placeholder="e.g. 0512346789"
                />
              </div>
            </div>
          </>
        )}

        {/* Step 3: Contact & Legal Credentials */}
        {activeFormTab === 'contact' && (
          <>
            <div className="form-section-title">Communication & Login Credentials</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="email">
                  Official Admin Email * <span style={{ fontSize: '11px', color: '#64748b' }}>(Used for login)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. info@technova.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Admin Login Password {selectedOrgId === 'new' && <span style={{ color: '#ef4444' }}>*</span>} <span style={{ fontSize: '11px', color: '#64748b' }}>(Used for login)</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder={selectedOrgId === 'new' ? "Set login password" : "Enter to change password"}
                  required={selectedOrgId === 'new'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Mobile Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone || formData.mobileNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. 9123456780"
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
                  placeholder="e.g. 01123456789"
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
                  placeholder="https://technova.com"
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

        {/* Step 4: Headquarters Address & Geolocation */}
        {activeFormTab === 'address' && (
          <>
            <div className="form-section-title">Primary Address Info & Geolocation</div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="addressLine1">Address Line 1</label>
                <input
                  type="text"
                  id="addressLine1"
                  name="addressLine1"
                  value={formData.addressLine1 || formData.street}
                  onChange={handleInputChange}
                  placeholder="e.g. Tower B, Tech Park"
                />
              </div>

              <div className="form-group">
                <label htmlFor="addressLine2">Address Line 2</label>
                <input
                  type="text"
                  id="addressLine2"
                  name="addressLine2"
                  value={formData.addressLine2 || formData.buildingName}
                  onChange={handleInputChange}
                  placeholder="e.g. 8th Floor, Block B"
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
                  placeholder="e.g. 8th Floor"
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
                  placeholder="e.g. Near Rajiv Chowk Metro Station"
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
                  placeholder="e.g. Connaught Place"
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
                  placeholder="e.g. New Delhi"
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
                  placeholder="e.g. New Delhi"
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
                  placeholder="e.g. Delhi"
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
                />
              </div>

              <div className="form-group">
                <label htmlFor="postalCode">Postal Code / PIN</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode || formData.pincode}
                  onChange={handleInputChange}
                  placeholder="e.g. 110001"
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
                  placeholder="e.g. 28.6328"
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
                  placeholder="e.g. 77.2197"
                />
              </div>
            </div>
          </>
        )}

        {/* Form Action Controls with Previous, Next, Clear & Save buttons */}
        <div className="org-form-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
          <div>
            {currentTabIndex > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveFormTab(tabsList[currentTabIndex - 1].id)}
              >
                &larr; Previous
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setFormData(emptyFormState)}
            >
              Clear Fields
            </button>

            {!isLastStep ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveFormTab(tabsList[currentTabIndex + 1].id);
                }}
              >
                Next &rarr;
              </button>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={isSaving}>
                {isSaving ? 'Onboarding & Saving...' : 'Save & Onboard Organization'}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};
