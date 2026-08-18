import { ConfigProvider } from 'antd';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import './App.css';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#14b8a6', // Teal
          borderRadius: 16,
          fontFamily: 'Inter, sans-serif',
          controlHeightLG: 54,
          colorTextHeading: '#2b3674',
          colorText: '#2b3674',
          colorTextPlaceholder: '#a3aed0',
          colorBorder: '#e0e5f2',
        },
        components: {
          Checkbox: {
            borderRadiusSM: 4,
          }
        }
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;

