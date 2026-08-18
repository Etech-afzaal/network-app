import React from 'react';

export interface VehicleStatusProps {
  activeVehicles: { type: string; count: number }[];
  idleVehicles: { type: string; count: number }[];
}

export const VehicleStatus: React.FC<VehicleStatusProps> = ({ activeVehicles, idleVehicles }) => {
  return (
    <div className="status-stats">
      <div className="status-block active-block">
        <div className="status-block-title active-title">
          Active
        </div>
        <div className="status-list">
          {activeVehicles.map((v, i) => (
            <div key={i} className="status-item">
              <span className="status-count active-count">{v.count}</span>
              <span className="status-type">{v.type}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="status-block idle-block">
        <div className="status-block-title idle-title">
          Idle
        </div>
        <div className="status-list">
          {idleVehicles.map((v, i) => (
            <div key={i} className="status-item">
              <span className="status-count idle-count">{v.count}</span>
              <span className="status-type">{v.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
