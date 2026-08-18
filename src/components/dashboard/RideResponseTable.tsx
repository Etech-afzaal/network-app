import React from 'react';
import { Check, X } from 'lucide-react';

export interface AffiliateResponse {
  name: string;
  vehicle: string;
  price: string;
}

export interface RideResponseItemProps {
  networkRef: string;
  userRef: string;
  date: string;
  time: string;
  vehicle: string;
  price: string;
  affiliates: AffiliateResponse[];
}

export const RideResponseTable: React.FC<{ data: RideResponseItemProps[] }> = ({ data }) => {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th style={{ whiteSpace: 'nowrap' }}>Network #<br/>Ref #</th>
            <th style={{ whiteSpace: 'nowrap' }}>Pickup Time</th>
            <th style={{ whiteSpace: 'nowrap' }}>Req. Vehicle<br/>Req. Price</th>
            <th style={{ whiteSpace: 'nowrap' }}>Affiliate Responses</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="table-row">
              <td>
                <div style={{fontWeight: 600}}>{row.userRef}</div>
                <div className="text-muted">{row.networkRef}</div>
              </td>
              <td>
                <div style={{fontWeight: 600}}>{row.date}</div>
                <div className="text-muted">{row.time}</div>
              </td>
              <td>
                <div style={{fontWeight: 600}}>{row.vehicle}</div>
                <div className="text-muted">{row.price}</div>
              </td>
              <td>
                <div className="affiliate-list">
                  {row.affiliates.map((aff, i) => (
                    <div key={i} className="affiliate-item">
                      <div className="affiliate-info">
                        <span className="affiliate-name">{aff.name}</span>
                        <span className="affiliate-details">{aff.vehicle}: {aff.price}</span>
                      </div>
                      <div className="affiliate-actions">
                        <button className="icon-btn btn-success"><Check size={16} /></button>
                        <button className="icon-btn btn-danger"><X size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
