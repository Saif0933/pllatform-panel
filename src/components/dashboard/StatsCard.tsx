import React from 'react';
import {
  BuildingIcon,
  EmployeesIcon,
  AttendanceIcon,
  BellIcon,
  ArrowUpRightIcon,
  StableIcon
} from '../common/Icons';
import { useCompaniesQuery } from '../../api/hook/useCompaniesDirectory';

interface StatItemProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  trendText: string;
  trendType: 'positive' | 'neutral' | 'urgent';
  trendIcon: React.ReactNode;
  rightGraphic: React.ReactNode;
  isActive?: boolean;
}

const StatCard: React.FC<StatItemProps> = ({
  icon,
  title,
  value,
  trendText,
  trendType,
  trendIcon,
  rightGraphic,
  isActive = false
}) => {
  const trendClass = `trend-badge ${trendType}`;
  return (
    <div className={`stats-card ${isActive ? 'active' : ''}`}>
      <div className="stats-card-header">
        <div className="stats-card-icon-container">
          {icon}
        </div>
        <div className="stats-card-badge-container">
          <span className={trendClass}>
            {trendIcon}
            <span className="trend-text">{trendText}</span>
          </span>
          <div className="stats-card-graphic">
            {rightGraphic}
          </div>
        </div>
      </div>
      <div className="stats-card-body">
        <span className="stats-card-title">{title}</span>
        <span className="stats-card-value">{value}</span>
      </div>
    </div>
  );
};

export const StatsSection: React.FC = () => {
  const { data: companies = [] } = useCompaniesQuery();

  const totalCompaniesCount = companies.length;
  const totalEmployeesCount = companies.reduce((sum, c) => sum + (c.employeeCount || 0), 0);
  const activeCompaniesCount = companies.filter((c) => c.status === 'Active').length;
  const onboardingCompaniesCount = companies.filter((c) => c.status === 'Onboarding').length;

  return (
    <div className="stats-grid">
      <StatCard
        title="Total Companies"
        value={totalCompaniesCount.toLocaleString()}
        trendText={`${activeCompaniesCount} Active`}
        trendType="positive"
        trendIcon={<ArrowUpRightIcon size={12} />}
        icon={<BuildingIcon size={22} className="text-gray-600" />}
        rightGraphic={
          <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="text-gray-300">
            <rect width="6" height="5" x="2" y="2" rx="1" fill="currentColor" opacity="0.3" />
            <rect width="6" height="5" x="10" y="2" rx="1" fill="currentColor" opacity="0.3" />
            <rect width="6" height="5" x="18" y="2" rx="1" fill="currentColor" opacity="0.3" />
            <rect width="6" height="5" x="2" y="9" rx="1" fill="currentColor" opacity="0.3" />
            <rect width="6" height="5" x="10" y="9" rx="1" fill="currentColor" opacity="0.1" />
            <rect width="6" height="5" x="18" y="9" rx="1" fill="currentColor" opacity="0.1" />
          </svg>
        }
      />
      <StatCard
        title="Total Platform Users"
        value={totalEmployeesCount > 1000 ? `${(totalEmployeesCount / 1000).toFixed(1)}k` : totalEmployeesCount.toLocaleString()}
        trendText="Enrolled"
        trendType="positive"
        trendIcon={<ArrowUpRightIcon size={12} />}
        icon={<EmployeesIcon size={22} className="text-violet-600" />}
        rightGraphic={
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none" className="text-gray-300">
            <circle cx="8" cy="8" r="4" fill="currentColor" opacity="0.2" />
            <path d="M2 18a6 6 0 0 1 12 0" fill="currentColor" opacity="0.2" />
            <circle cx="20" cy="8" r="3" fill="currentColor" opacity="0.3" />
            <path d="M15 18a5 5 0 0 1 10 0" fill="currentColor" opacity="0.3" />
          </svg>
        }
        isActive={true}
      />
      <StatCard
        title="Active Organizations"
        value={activeCompaniesCount.toString()}
        trendText="Operational"
        trendType="neutral"
        trendIcon={<StableIcon size={12} />}
        icon={<AttendanceIcon size={22} className="text-orange-500" />}
        rightGraphic={
          <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="text-gray-300">
            <path d="M3 10 l4 4 l10 -10 M7 14 l4 4 l10 -10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
          </svg>
        }
      />
      <StatCard
        title="Onboarding Clients"
        value={onboardingCompaniesCount.toString()}
        trendText="Pending Setup"
        trendType="urgent"
        trendIcon={
          <span style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'currentColor', marginRight: '2px' }} />
        }
        icon={<BellIcon size={22} className="text-red-500" />}
        rightGraphic={
          <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="text-gray-300">
            <rect width="16" height="14" x="4" y="3" rx="2" fill="currentColor" opacity="0.1" />
            <line x1="8" y1="7" x2="16" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
            <line x1="8" y1="11" x2="12" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          </svg>
        }
      />
    </div>
  );
};
