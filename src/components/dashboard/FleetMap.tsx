import React from 'react';
import { Car } from 'lucide-react';

export interface FleetMapProps {
  drivers: {
    name: string;
    statusText: string;
    statusType: 'active' | 'idle';
    x: number;
    y: number;
  }[];
}

export const FleetMap: React.FC<FleetMapProps> = ({ drivers }) => {
  return (
    <div className="map-container">
      <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="map" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, opacity: 0.8 }} />
      
      {drivers.map((driver, index) => (
        <div key={index} className={`map-pin-container ${driver.statusType}`} style={{ left: `${driver.x}%`, top: `${driver.y}%` }}>
          <div className="pin-icon-box">
            <Car size={16} color="white" strokeWidth={2.5} />
          </div>
          <div className="pin-info-box">
            <span className="pin-name">{driver.name}</span>
            <span className="pin-status">{driver.statusText}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
