import React from 'react';

export interface TopDriverProps {
  name: string;
  score: number;
  maxScore: number;
  avatarUrl?: string;
}

export const TopDrivers: React.FC<{ title: string, drivers: TopDriverProps[] }> = ({ title, drivers }) => {
  return (
    <div className="section-container" style={{ flex: 1 }}>
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="top-list">
        <div className="top-item" style={{ color: '#71717a', fontSize: '12px', fontWeight: 500, paddingBottom: '8px' }}>
          <div>Name</div>
          <div>Total Hours</div>
          <div>Rating</div>
        </div>
        {drivers.map((driver, index) => (
          <div key={index} className="top-item">
            <div className="top-avatar-name">
              <div className="top-avatar">
                <img 
                  src={driver.avatarUrl || `https://i.pravatar.cc/150?u=${encodeURIComponent(driver.name)}`} 
                  alt={driver.name}
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                />
              </div>
              <div className="top-name">{driver.name}</div>
            </div>
            <div className="top-score">{driver.score}</div>
            <div className="top-bar-container">
              <div 
                className="top-bar" 
                style={{ width: `${(driver.score / driver.maxScore) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
