import React from 'react';

interface BarData {
  height: number;      // total height percentage
  baseHeight: number;  // base height percentage (dark purple)
  capHeight: number;   // cap height percentage (light purple)
  isHighest?: boolean; // if true, render as solid dark purple/blue
}

export const RevenueChart: React.FC = () => {
  const bars: BarData[] = [
    { height: 35, baseHeight: 25, capHeight: 10 },
    { height: 50, baseHeight: 38, capHeight: 12 },
    { height: 42, baseHeight: 30, capHeight: 12 },
    { height: 60, baseHeight: 48, capHeight: 12 },
    { height: 75, baseHeight: 63, capHeight: 12 },
    { height: 80, baseHeight: 70, capHeight: 10 },
    { height: 55, baseHeight: 43, capHeight: 12 },
    { height: 68, baseHeight: 56, capHeight: 12 },
    { height: 92, baseHeight: 92, capHeight: 0, isHighest: true },
    { height: 70, baseHeight: 58, capHeight: 12 },
    { height: 74, baseHeight: 62, capHeight: 12 },
  ];

  return (
    <div className="revenue-card">
      <div className="revenue-header">
        <div className="revenue-title-container">
          <h3 className="revenue-title">Revenue Distribution</h3>
          <p className="revenue-subtitle">Annual platform revenue across all client tiers.</p>
        </div>
        <div className="revenue-actions">
          <button className="duration-dropdown">
            <span>Last 12 Months</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-1 text-gray-500"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-bars">
          {bars.map((bar, idx) => (
            <div key={idx} className="chart-bar-wrapper">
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
      </div>
    </div>
  );
};
