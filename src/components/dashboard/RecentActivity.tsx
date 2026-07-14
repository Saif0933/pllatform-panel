import React from 'react';
import { BriefcaseIcon, PayrollIcon, LeafIcon } from '../common/Icons';

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

export const RecentActivity: React.FC = () => {
  const activities: ActivityItem[] = [
    {
      id: '1',
      title: 'New company added',
      description: 'Global Logistics Inc. joined the platform.',
      time: '12 MINUTES AGO',
      icon: <BriefcaseIcon size={16} />,
      iconBg: '#e6fcf5',
      iconColor: '#0ca678'
    },
    {
      id: '2',
      title: 'Payroll processed',
      description: 'July payroll completed for 12,400 staff members.',
      time: '2 HOURS AGO',
      icon: <PayrollIcon size={16} />,
      iconBg: '#edf2ff',
      iconColor: '#4c6ef5'
    },
    {
      id: '3',
      title: 'Leave request approved',
      description: "Sarah Connor's sabbatical was approved by Dept Head.",
      time: '5 HOURS AGO',
      icon: <LeafIcon size={16} />,
      iconBg: '#fff9db',
      iconColor: '#f59f00'
    }
  ];

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3 className="activity-title">Recent Activity</h3>
        <button className="view-all-link">View All</button>
      </div>

      <div className="activity-timeline">
        {activities.map((act, index) => (
          <div key={act.id} className="timeline-item">
            <div className="timeline-left">
              <div
                className="timeline-icon-wrapper"
                style={{ backgroundColor: act.iconBg, color: act.iconColor }}
              >
                {act.icon}
              </div>
              {index < activities.length - 1 && <div className="timeline-line" />}
            </div>
            <div className="timeline-right">
              <span className="activity-item-title">{act.title}</span>
              <p className="activity-item-desc">{act.description}</p>
              <span className="activity-item-time">{act.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
