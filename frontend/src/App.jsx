import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ELI10Provider } from './context/ELI10Context';
import AppLayout from './components/layout/AppLayout';
import ToastAlerts from './components/common/ToastAlerts';
import Onboarding from './components/common/Onboarding';
import FloatingChatbot from './components/common/FloatingChatbot';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DatasetUpload from './pages/DatasetUpload';
import BiasDetection from './pages/BiasDetection';
import BiasSimulation from './pages/BiasSimulation';
import ExplainableAI from './pages/ExplainableAI';
import ModelComparison from './pages/ModelComparison';
import BiasMitigation from './pages/BiasMitigation';
import EthicalRiskScore from './pages/EthicalRiskScore';
import ComplianceReport from './pages/ComplianceReport';
import ScenarioMode from './pages/ScenarioMode';
import ContinuousMonitoring from './pages/ContinuousMonitoring';
import Settings from './pages/Settings';
import PerspectiveSimulation from './pages/PerspectiveSimulation';
import InteractiveStory from './pages/InteractiveStory';
import BiasPrediction from './pages/BiasPrediction';
import FairnessCertificate from './pages/FairnessCertificate';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <>
      <ToastAlerts />
      <Onboarding />
      <FloatingChatbot />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<DatasetUpload />} />
          <Route path="/bias-detection" element={<BiasDetection />} />
          <Route path="/simulation" element={<BiasSimulation />} />
          <Route path="/explainable-ai" element={<ExplainableAI />} />
          <Route path="/model-comparison" element={<ModelComparison />} />
          <Route path="/mitigation" element={<BiasMitigation />} />
          <Route path="/risk-score" element={<EthicalRiskScore />} />
          <Route path="/reports" element={<ComplianceReport />} />
          <Route path="/scenarios" element={<ScenarioMode />} />
          <Route path="/monitoring" element={<ContinuousMonitoring />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/perspective" element={<PerspectiveSimulation />} />
          <Route path="/story" element={<InteractiveStory />} />
          <Route path="/prediction" element={<BiasPrediction />} />
          <Route path="/certificate" element={<FairnessCertificate />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ELI10Provider>
          <DataProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </DataProvider>
        </ELI10Provider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
