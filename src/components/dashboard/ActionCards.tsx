import React from 'react';
import { UserPlusIcon, FinancialsIcon, OrgVisualizerIcon } from '../common/Icons';

export const ActionCards: React.FC = () => {
  return (
    <div className="action-cards-grid">
      <div className="action-card dark">
        <div className="action-card-icon-container bg-violet-indigo">
          <UserPlusIcon size={22} className="text-white" />
        </div>
        <div className="action-card-text">
          <span className="action-card-title">Add New Employee</span>
          <p className="action-card-desc">Quickly onboard a new member to any entity.</p>
        </div>
      </div>

      <div className="action-card">
        <div className="action-card-icon-container bg-gray-100">
          <FinancialsIcon size={22} className="text-gray-700" />
        </div>
        <div className="action-card-text">
          <span className="action-card-title">Generate Financials</span>
          <p className="action-card-desc">Compile payroll and tax reports for Q4.</p>
        </div>
      </div>

      <div className="action-card">
        <div className="action-card-icon-container bg-gray-100">
          <OrgVisualizerIcon size={22} className="text-gray-700" />
        </div>
        <div className="action-card-text">
          <span className="action-card-title">Org Visualizer</span>
          <p className="action-card-desc">Review the corporate hierarchy structure.</p>
        </div>
      </div>
    </div>
  );
};
