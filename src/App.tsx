import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { LiveChat } from './components/common/LiveChat';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Notifications } from '@mantine/notifications';

// Lazy load route components
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const KYC = lazy(() => import('./pages/KYC'));
const KYCSubmitted = lazy(() => import('./pages/KYCSubmitted'));
const Admin = lazy(() => import('./pages/Admin'));
const Positions = lazy(() => import('./pages/Positions'));
const History = lazy(() => import('./pages/History'));
const Settings = lazy(() => import('./pages/Settings'));

// Trading Pages
const ForexTrading = lazy(() => import('./pages/trading/ForexTrading'));
const CommoditiesTrading = lazy(() => import('./pages/trading/CommoditiesTrading'));
const IndicesTrading = lazy(() => import('./pages/trading/IndicesTrading'));
const CryptoTrading = lazy(() => import('./pages/trading/CryptoTrading'));
const SharesTrading = lazy(() => import('./pages/trading/SharesTrading'));
// Platform Pages
const MT4Platform = lazy(() => import('./pages/platforms/MT4Platform'));
const MT5Platform = lazy(() => import('./pages/platforms/MT5Platform'));
const CTraderPlatform = lazy(() => import('./pages/platforms/CTraderPlatform'));

function App() {
  return (
    <Router>
      <Notifications />
      <LiveChat />
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/kyc-submitted" element={<KYCSubmitted />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kyc"
            element={
              <ProtectedRoute>
                <KYC />
              </ProtectedRoute>
            }
          />
          <Route
            path="/positions"
            element={
              <ProtectedRoute>
                <Positions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* Trading Pages */}
          <Route path="/trading/forex" element={<ForexTrading />} />
          <Route path="/trading/commodities" element={<CommoditiesTrading />} />
          <Route path="/trading/indices" element={<IndicesTrading />} />
          <Route path="/trading/crypto" element={<CryptoTrading />} />
          <Route path="/trading/shares" element={<SharesTrading />} />

          {/* Platform Pages */}
          <Route path="/platforms/mt4" element={<MT4Platform />} />
          <Route path="/platforms/mt5" element={<MT5Platform />} />
          <Route path="/platforms/ctrader" element={<CTraderPlatform />} />

          {/* Admin Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
