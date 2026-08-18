import React from 'react';
import './DashboardPage.css';
import { StatCard } from '../components/dashboard/StatCard';
import { type RideOfferProps } from '../components/dashboard/RideOfferCard';
import { RideOffersSlider } from '../components/dashboard/RideOffersSlider';
import { RideResponseTable, type RideResponseItemProps } from '../components/dashboard/RideResponseTable';
import { FleetMap } from '../components/dashboard/FleetMap';
import { VehicleStatus } from '../components/dashboard/VehicleStatus';
import { TopDrivers } from '../components/dashboard/TopDrivers';
import { Inbox, BarChart2, Navigation, Radio, Search, X, Bell } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';

export const DashboardPage: React.FC = () => {
  // Mock Data based on Figma design
  const rideOffers: RideOfferProps[] = [
    {
      id: "A12341234",
      companyName: "ABC Limo",
      watchingCount: 5,
      vehicleType: "Sedan - One Way",
      locationCode: "NY 10101",
      pickupAddress: "321 Main Street",
      dropoffAddress: "E 7th St, East Village",
      state: "default"
    },
    {
      id: "A12341235",
      companyName: "ABC Limo",
      watchingCount: 5,
      vehicleType: "Sedan - One Way",
      locationCode: "NY 10101",
      pickupAddress: "321 Main Street",
      dropoffAddress: "E 7th St, East Village",
      offerStatus: "Offer Sent!",
      price: "$200",
      state: "offerSent"
    },
    {
      id: "A12341236",
      companyName: "Elite Transfer",
      watchingCount: 12,
      vehicleType: "SUV - Round Trip",
      locationCode: "LA 90210",
      pickupAddress: "Beverly Hills Hotel",
      dropoffAddress: "LAX Airport",
      state: "default"
    },
    {
      id: "A12341237",
      companyName: "City Executive",
      watchingCount: 3,
      vehicleType: "Luxury Sedan",
      locationCode: "MIA 33101",
      pickupAddress: "Miami Beach",
      dropoffAddress: "Downtown Miami",
      state: "default"
    }
  ];

  const rideResponses: RideResponseItemProps[] = [
    {
      networkRef: "BR345",
      userRef: "A435",
      date: "24 Feb 2025",
      time: "10:00 AM",
      vehicle: "Sedan",
      price: "$120.34",
      affiliates: [
        { name: "ABC Limo", vehicle: "SUV", price: "$120.34" },
        { name: "ABC Limo", vehicle: "SUV", price: "$120.34" }
      ]
    },
    {
      networkRef: "BR345",
      userRef: "A435",
      date: "24 Feb 2025",
      time: "10:00 AM",
      vehicle: "Sedan",
      price: "$120.34",
      affiliates: [
        { name: "ABC Limo", vehicle: "SUV", price: "$120.34" }
      ]
    },
    {
      networkRef: "BR346",
      userRef: "A436",
      date: "25 Feb 2025",
      time: "11:30 AM",
      vehicle: "SUV",
      price: "$150.00",
      affiliates: [
        { name: "Elite Rides", vehicle: "SUV", price: "$155.00" },
        { name: "City Transit", vehicle: "SUV", price: "$145.00" }
      ]
    },
    {
      networkRef: "BR347",
      userRef: "A437",
      date: "26 Feb 2025",
      time: "02:15 PM",
      vehicle: "Luxury",
      price: "$250.00",
      affiliates: [
        { name: "Premium Limo", vehicle: "Luxury", price: "$250.00" }
      ]
    }
  ];

  const fleetDrivers = [
    { name: "Eric Jones", statusText: "Sedan - In Progress", statusType: "active" as const, x: 30, y: 40 },
    { name: "John Smith", statusText: "SUV - Idle", statusType: "idle" as const, x: 60, y: 70 },
    { name: "Jamie Jane", statusText: "SUV - Idle", statusType: "idle" as const, x: 70, y: 30 },
  ];

  const activeVehicles = [
    { type: "Sedan", count: 2 },
    { type: "SUV", count: 3 },
    { type: "Luxury", count: 1 }
  ];

  const idleVehicles = [
    { type: "Luxury", count: 1 },
    { type: "Sprinter", count: 2 },
    { type: "Bus", count: 5 }
  ];

  const topDrivers = [
    { name: "Eric Jones", score: 9821, maxScore: 10000 },
    { name: "Jamie Jones", score: 7032, maxScore: 10000 },
    { name: "Andrea", score: 5204, maxScore: 10000 },
    { name: "Ibrahim", score: 2309, maxScore: 10000 }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Sidebar />
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <div className="header-actions">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input type="text" className="search-input" placeholder="Global Search" />
              <X className="search-clear" size={18} />
            </div>
            <div className="notification-btn">
              <Bell size={20} />
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          <StatCard label="New Messages" value="12" icon={<Inbox size={24} />} />
          <StatCard label="Earnings This Week" value="$350.4" icon={<BarChart2 size={24} />} />
          <StatCard label="Upcoming Rides" value="5" icon={<Navigation size={24} />} />
          <StatCard
            label="Offline Drivers"
            value="4"
            valueColor="var(--color-danger)"
            icon={<Radio size={24} color="var(--color-danger)" />}
            iconBg="rgba(243, 18, 96, 0.1)"
          />
        </div>

        <div className="dashboard-grid">
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>

            {/* Ride Offers */}
            <div className="section-container white-bg">
              <div className="section-header">
                <h2 className="section-title">Ride Offers</h2>
                <a href="#" className="see-all">See All</a>
              </div>
              <RideOffersSlider offers={rideOffers} />
            </div>

            {/* Fleet Map */}
            <div className="section-container white-bg">
              <div className="section-header">
                <h2 className="section-title">Fleet Map</h2>
                <div style={{ cursor: 'pointer', color: '#71717a' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                </div>
              </div>
              <FleetMap drivers={fleetDrivers} />
              <VehicleStatus activeVehicles={activeVehicles} idleVehicles={idleVehicles} />
            </div>

          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>

            {/* Ride Responses */}
            <div className="section-container white-bg">
              <div className="section-header">
                <h2 className="section-title">Ride Responses</h2>
                <a href="#" className="see-all">See All</a>
              </div>
              <RideResponseTable data={rideResponses} />
            </div>

            {/* Top Drivers (Full width) */}
            <div className="section-container white-bg">
              <TopDrivers title="Top Drivers" drivers={topDrivers} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
