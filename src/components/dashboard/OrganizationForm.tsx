import React, { useState } from 'react';
import { BuildingIcon } from '../common/Icons';

export const OrganizationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: 'HRMS Core Ltd',
    registrationId: 'REG-9081273-X',
    industry: 'Technology & Software',
    foundedYear: '2019',
    email: 'admin@hrmscore.co',
    phone: '+1 (555) 019-2834',
    website: 'https://hrmscore.co',
    address: '100 Innovation Way, Suite 400',
    cityCountry: 'San Francisco, CA, USA',
    employeeCount: '500-1000',
    about: 'HRMS Core is a global enterprise human resource management provider, helping businesses across 12 countries coordinate personnel, payroll, attendance, and analytics seamlessly.'
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('Company details successfully updated!');
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="org-form-container">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast-alert">
          <svg className="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="org-form-header">
        <div className="org-header-left">
          <div className="org-avatar-upload">
            <div className="org-avatar-preview">
              <BuildingIcon size={32} className="text-violet-600" />
            </div>
            <button className="upload-avatar-btn">Change Logo</button>
          </div>
          <div className="org-header-titles">
            <h2 className="org-title">{formData.companyName}</h2>
            <p className="org-subtitle">Manage and update your primary enterprise organization profiles.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="org-form-body">
        <div className="form-section-title">General Information</div>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="registrationId">Registration / Tax ID</label>
            <input
              type="text"
              id="registrationId"
              name="registrationId"
              value={formData.registrationId}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="industry">Industry Sector</label>
            <select
              id="industry"
              name="industry"
              value={formData.industry}
              onChange={handleInputChange}
            >
              <option value="Technology & Software">Technology & Software</option>
              <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
              <option value="Financial Services">Financial Services</option>
              <option value="Security & Guarding">Security & Guarding</option>
              <option value="Healthcare & BioTech">Healthcare & BioTech</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="foundedYear">Founded Year</label>
            <input
              type="text"
              id="foundedYear"
              name="foundedYear"
              value={formData.foundedYear}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="form-section-title">Contact & Location Details</div>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="email">Official Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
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
            />
          </div>

          <div className="form-group">
            <label htmlFor="employeeCount">Employee Count Range</label>
            <select
              id="employeeCount"
              name="employeeCount"
              value={formData.employeeCount}
              onChange={handleInputChange}
            >
              <option value="1-50">1-50 employees</option>
              <option value="50-200">50-200 employees</option>
              <option value="200-500">200-500 employees</option>
              <option value="500-1000">500-1000 employees</option>
              <option value="1000+">1000+ employees</option>
            </select>
          </div>
        </div>

        <div className="form-grid single-col">
          <div className="form-group">
            <label htmlFor="address">Headquarters Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="cityCountry">City, State & Country</label>
            <input
              type="text"
              id="cityCountry"
              name="cityCountry"
              value={formData.cityCountry}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="about">Company Description</label>
            <textarea
              id="about"
              name="about"
              rows={4}
              value={formData.about}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="org-form-actions">
          <button type="button" className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  );
};
