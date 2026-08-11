import React from 'react';
import { BriefcaseIcon } from '../common/Icons';
import { useCompaniesQuery } from '../../api/hook/useCompaniesDirectory';

export const RecentActivity: React.FC = () => {
  const { data: companies = [] } = useCompaniesQuery();

  // Dynamically map companies into recent platform activities
  const activities = companies.slice(0, 5).map((comp) => ({
    id: comp.id,
    title: `Company ${comp.status === 'Active' ? 'Active' : 'Onboarding'}`,
    description: `${comp.name} (${comp.industry}) registered with ${comp.employeeCount} active user licenses.`,
    time: comp.onboardedDate ? `ONBOARDED ${comp.onboardedDate.toUpperCase()}` : 'RECENTLY ADDED',
    iconBg: comp.iconBg || '#e6fcf5',
    iconColor: comp.iconColor || '#0ca678'
  }));

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3 className="activity-title">Recent Activity</h3>
      </div>

      <div className="activity-timeline">
        {activities.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: '#6b7280', fontSize: '13px' }}>
            No recent platform activity recorded.
          </div>
        ) : (
          activities.map((act, index) => (
            <div key={act.id} className="timeline-item">
              <div className="timeline-left">
                <div
                  className="timeline-icon-wrapper"
                  style={{ backgroundColor: act.iconBg, color: act.iconColor }}
                >
                  <BriefcaseIcon size={16} />
                </div>
                {index < activities.length - 1 && <div className="timeline-line" />}
              </div>
              <div className="timeline-right">
                <span className="activity-item-title">{act.title}</span>
                <p className="activity-item-desc">{act.description}</p>
                <span className="activity-item-time">{act.time}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
