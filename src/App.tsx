import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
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
import { LandingView } from './components/views/LandingView';
import { AiStudioView } from './components/views/AiStudioView';
import { AiPhotoAnalysisModal } from './components/modals/AiPhotoAnalysisModal';

const MainContent: React.FC = () => {
  const { activeView } = useApp();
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

  if (activeView === 'landing') {
    return (
      <div className="min-h-screen bg-white">
        <LandingView />
      </div>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        if (role === 'admin') return <AdminDashboard />;
        if (role === 'supervisor') return <SupervisorDashboard />;
        if (role === 'engineer') return <EngineerDashboard />;
        if (role === 'client') return <ClientDashboard />;
        return <AdminDashboard />;
      case 'inspections': return <InspectionsView />;
      case 'findings': return <FindingsView />;
      case 'work_orders': return <WorkOrdersView />;
      case 'maintenance': return <MaintenanceView />;
      case 'map': return <MapView />;
      case 'parks': return <ParksView />;
      case 'rides': return <RidesView />;
      case 'ride_profile': return <RideProfileView />;
      case 'checklists': return <ChecklistTemplatesView />;
      case 'engineers': return <EngineersView />;
      case 'clients': return <ClientsView />;
      case 'reports': return <ReportsView />;
      case 'analytics': return <AnalyticsView />;
      case 'notifications': return <NotificationsView />;
      case 'audit_logs': return <AuditLogsView />;
      case 'settings': return <SettingsView />;
      case 'ai_studio': return <AiStudioView />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <AppShell currentView={activeView}>
      {renderView()}
      <AiPhotoAnalysisModal />
    </AppShell>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
