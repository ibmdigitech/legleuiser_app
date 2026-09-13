import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { LoginView } from './components/views/LoginView';
import { AdminDashboard } from './components/views/AdminDashboard';
import { EngineerDashboard } from './components/views/EngineerDashboard';
import { SupervisorDashboard } from './components/views/SupervisorDashboard';
import { ClientDashboard } from './components/views/ClientDashboard';
import { ParksView } from './components/views/ParksView';
import { RidesView } from './components/views/RidesView';
import { RideProfileView } from './components/views/RideProfileView';
import { InspectionsView } from './components/views/InspectionsView';
import { FindingsView } from './components/views/FindingsView';
import { WorkOrdersView } from './components/views/WorkOrdersView';
import { MaintenanceView } from './components/views/MaintenanceView';
import { ReportsView } from './components/views/ReportsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { EngineersView } from './components/views/EngineersView';
import { ClientsView } from './components/views/ClientsView';
import { ChecklistTemplatesView } from './components/views/ChecklistTemplatesView';
import { NotificationsView } from './components/views/NotificationsView';
import { AuditLogsView } from './components/views/AuditLogsView';
import { SettingsView } from './components/views/SettingsView';
import { MapView } from './components/views/MapView';
import { AiStudioView } from './components/views/AiStudioView';
import { AiPhotoAnalysisModal } from './components/modals/AiPhotoAnalysisModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ShieldCheck } from 'lucide-react';

const AppRoutes: React.FC = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const role = user?.role;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-primary-800 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const renderView = () => {
    switch (window.location.pathname) {
      case '/dashboard':
        if (role === 'admin') return <AdminDashboard />;
        if (role === 'supervisor') return <SupervisorDashboard />;
        if (role === 'engineer') return <EngineerDashboard />;
        if (role === 'client') return <ClientDashboard />;
        return <AdminDashboard />;
      case '/jobs': return <WorkOrdersView />; // Reusing WorkOrdersView for Jobs
      case '/schedule': return <MaintenanceView />; // Reusing MaintenanceView for Schedule
      case '/inspections': return <InspectionsView />;
      case '/findings': return <FindingsView />;
      case '/work-orders': return <WorkOrdersView />;
      case '/maintenance': return <MaintenanceView />;
      case '/map': return <MapView />;
      case '/parks': return <ParksView />;
      case '/rides': return <RidesView />;
      case '/ride-profile': return <RideProfileView />;
      case '/checklists': return <ChecklistTemplatesView />;
      case '/engineers': return <EngineersView />;
      case '/clients': return <ClientsView />;
      case '/reports': return <ReportsView />;
      case '/analytics': return <AnalyticsView />;
      case '/notifications': return <NotificationsView />;
      case '/audit-logs': return <AuditLogsView />;
      case '/settings': return <SettingsView />;
      case '/ai-studio': return <AiStudioView />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <AppShell>
      {renderView()}
      <AiPhotoAnalysisModal />
    </AppShell>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <AuthProvider>
          <AppProvider>
            <Routes>
              <Route path="/login" element={<LoginView />} />
              <Route path="/*" element={<AppRoutes />} />
            </Routes>
          </AppProvider>
        </AuthProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default App;
