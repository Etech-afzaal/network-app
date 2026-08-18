import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface RideOfferProps {
  id: string;
  companyName: string;
  watchingCount: number;
  vehicleType: string;
  locationCode: string;
  pickupAddress: string;
  dropoffAddress: string;
  offerStatus?: string;
  price?: string;
  state: "default" | "offerSent";
}

export const RideOfferCard: React.FC<RideOfferProps> = ({
  id,
  companyName,
  watchingCount,
  vehicleType,
  locationCode,
  pickupAddress,
  dropoffAddress,
  offerStatus,
  price,
  state
}) => {
  return (
    <div className="ride-offer-card">
      <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="map" className="card-bg-image" />
      <div className={`card-overlay ${state === 'offerSent' ? 'frosted' : 'light'}`}></div>
      
      <div className="card-content">
        <div className="offer-header">
          <span style={{ fontSize: '24px', fontWeight: 600, color: '#11181c' }}>{id}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', fontWeight: 600, color: '#11181c' }}>
          <span>{companyName}</span>
          <span style={{ color: '#71717a', fontSize: '10px' }}>{watchingCount} Watching <span style={{color: '#f31260'}}>●</span></span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#71717a', marginTop: '4px' }}>
          <span>{vehicleType}</span>
          <span>{locationCode}</span>
        </div>

        {state === 'default' && (
          <div className="offer-address-map">
            <div className="address-pill pickup-pill">
              {pickupAddress}
            </div>
            <div className="address-path">
              <svg width="2" height="40" viewBox="0 0 2 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1" y1="0" x2="1" y2="40" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="4 4"/>
              </svg>
            </div>
            <div className="address-pill dropoff-pill">
              {dropoffAddress}
            </div>
          </div>
        )}
        
        {state === 'offerSent' ? (
          <div className="offer-sent-content">
            <div className="offer-status-large">{offerStatus || 'Offer Sent!'}</div>
            <div className="offer-vehicle-large">Sedan</div>
            <div className="offer-price-large">{price}</div>
            <button className="btn btn-retract">Retract Offer 00:30</button>
          </div>
        ) : (
          <div className="offer-actions" style={{ marginTop: 'auto' }}>
            <button className="btn btn-rounded" style={{ color: '#12cabd' }}>Offer</button>
            <button className="btn btn-rounded" style={{ color: '#71717a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              Vehicle <ChevronDown size={14} style={{marginLeft: '4px'}}/>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
