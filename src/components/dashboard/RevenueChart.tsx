import React from 'react';
import { useCompaniesQuery } from '../../api/hook/useCompaniesDirectory';

export const RevenueChart: React.FC = () => {
  const { data: companies = [] } = useCompaniesQuery();

  // Dynamically calculate distribution bars based on company employee counts
  const bars = companies.map((comp) => {
    const rawVal = comp.employeeCount || 10;
    const height = Math.min(95, Math.max(20, Math.round((rawVal / 1000) * 100)));
    return {
      height,
      baseHeight: Math.round(height * 0.8),
      capHeight: Math.round(height * 0.2),
      isHighest: height > 85,
      name: comp.name
    };
  });

  return (
    <div className="revenue-card">
      <div className="revenue-header">
        <div className="revenue-title-container">
          <h3 className="revenue-title">Revenue & User Distribution</h3>
          <p className="revenue-subtitle">Platform allocation across active client subscriptions.</p>
        </div>
        <div className="revenue-actions">
          <span className="duration-dropdown">
            <span>{companies.length} Active Accounts</span>
          </span>
        </div>
      </div>

      <div className="chart-container">
        {bars.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280', fontSize: '13px' }}>
            No revenue distribution data available.
          </div>
        ) : (
          <div className="chart-bars">
            {bars.map((bar, idx) => (
              <div key={idx} className="chart-bar-wrapper" title={`${bar.name}: ${bar.height}% capacity`}>
                <div className="chart-bar" style={{ height: `${bar.height}%` }}>
                  {bar.isHighest ? (
                    <div className="bar-solid-active" />
                  ) : (
                    <>
                      <div className="bar-cap" style={{ height: `${(bar.capHeight / bar.height) * 100}%` }} />
                      <div className="bar-base" style={{ height: `${(bar.baseHeight / bar.height) * 100}%` }} />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
