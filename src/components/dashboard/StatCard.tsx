import React from 'react';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  valueColor?: string;
  iconBg?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, valueColor, iconBg }) => {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={iconBg ? { backgroundColor: iconBg } : undefined}>
        {icon}
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value" style={valueColor ? { color: valueColor } : undefined}>{value}</span>
      </div>
    </div>
  );
};
