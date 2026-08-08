import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  UserRole, ActiveView, AmusementPark, Ride, Inspection, Finding,
  WorkOrder, MaintenanceRecord, Certificate, Notification, AuditLog,
  Report, ChecklistTemplate, Company, User
} from '../types';
import {
  mockParks, mockRides, mockFindings, mockWorkOrders,
  mockUsers, mockCompanies
} from '../data/mockData';

export interface AppContextType {
  activeView: ActiveView;
  setActiveView: (_view: ActiveView) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (_val: boolean) => void;

  companies: Company[];
  users: User[];
  engineers: User[];
  parks: AmusementPark[];
  rides: Ride[];
  inspections: Inspection[];
  findings: Finding[];
  workOrders: WorkOrder[];
  maintenanceRecords: MaintenanceRecord[];
  certificates: Certificate[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  reports: Report[];
  checklistTemplates: ChecklistTemplate[];

  selectedPark: AmusementPark;
  setSelectedPark: (_park: AmusementPark) => void;
  selectedRide: Ride | null;
  setSelectedRide: (_ride: Ride | null) => void;
  selectedInspection: Inspection | null;
  setSelectedInspection: (_inspection: Inspection | null) => void;

  darkMode: boolean;
  setDarkMode: (_val: boolean) => void;
  isOfflineMode: boolean;
  setIsOfflineMode: (_val: boolean) => void;
  offlineQueueCount: number;
  globalSearchOpen: boolean;
  setGlobalSearchOpen: (_val: boolean) => void;
  notification: string | null;
  setNotification: (_msg: string | null) => void;
  showCreateWorkOrderModal: boolean;
  setShowCreateWorkOrderModal: (_val: boolean) => void;

  addInspection: (_inspection: Inspection) => void;
  updateInspection: (_id: string, _data: Partial<Inspection>) => void;
  addFinding: (_finding: Finding) => void;
  updateFinding: (_id: string, _data: Partial<Finding>) => void;
  addWorkOrder: (_workOrder: WorkOrder) => void;
  updateWorkOrder: (_id: string, _data: Partial<WorkOrder>) => void;
  addCertificate: (_certificate: Certificate) => void;
  addNotification: (_notification: Notification) => void;
  markNotificationRead: (_id: string) => void;
  addAuditLog: (_log: Omit<AuditLog, 'id' | 'createdAt'>) => void;
  addReport: (_report: Report) => void;
  addChecklistTemplate: (_template: ChecklistTemplate) => void;
  updateChecklistTemplate: (_id: string, _data: Partial<ChecklistTemplate>) => void;

  triggerSyncOfflineQueue: () => void;

  role: UserRole;
  setRole: (_newRole: UserRole) => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (_val: boolean) => void;
  addInspectionReport: (_report: Inspection) => void;
  approveReport: (_reportId: string) => void;
  qrModalRide: Ride | null;
  setQrModalRide: (_ride: Ride | null) => void;
  pdfModalReport: Inspection | null;
  setPdfModalReport: (_report: Inspection | null) => void;
  aiModalPhoto: { url: string; rideName: string } | null;
  setAiModalPhoto: (_data: { url: string; rideName: string } | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  const [activeView, setActiveView] = useState<ActiveView>('landing');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [offlineQueueCount, setOfflineQueueCount] = useState(0);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [showCreateWorkOrderModal, setShowCreateWorkOrderModal] = useState(false);

  // Backward compatible state
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [qrModalRide, setQrModalRide] = useState<Ride | null>(null);
  const [pdfModalReport, setPdfModalReport] = useState<Inspection | null>(null);
  const [aiModalPhoto, setAiModalPhoto] = useState<{ url: string; rideName: string } | null>(null);

  // Data state
  const [companies, _setCompanies] = useState<Company[]>(mockCompanies);
  const [users, _setUsers] = useState<User[]>(mockUsers);
  const [engineers, _setEngineers] = useState<User[]>(mockUsers.filter(u => u.role === 'engineer' || u.role === 'supervisor'));
  const [parks, _setParks] = useState<AmusementPark[]>(mockParks);
  const [rides, _setRides] = useState<Ride[]>(mockRides);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [findings, setFindings] = useState<Finding[]>(mockFindings);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  const [maintenanceRecords, _setMaintenanceRecords] = useState<MaintenanceRecord[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [checklistTemplates, setChecklistTemplates] = useState<ChecklistTemplate[]>([]);

  const [selectedPark, setSelectedPark] = useState<AmusementPark>(() => mockParks[0] || {
    id: 'park-1', companyId: 'comp-1', name: 'Default Park', location: '', address: '', city: '', country: '',
    contactPerson: '', contactPhone: '', contactEmail: '', operatingHours: '', status: 'active',
    coordinates: { lat: 0, lng: 0 }, images: [], totalRides: 0, pendingInspections: 0,
    criticalIssues: 0, assignedEngineers: 0, createdAt: new Date().toISOString()
  });
  const [selectedRide, setSelectedRide] = useState<Ride | null>(() => mockRides[0] || null);
  const [selectedInspection, setSelectedInspection] = useState<Inspection | null>(null);

  const role = user?.role || 'engineer';

  const setRole = (_newRole: UserRole) => {
    // Role is managed by AuthContext, this is a compatibility shim
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addInspection = (newInspection: Inspection) => {
    if (isOfflineMode) {
      const existing = JSON.parse(localStorage.getItem('leg_offline_inspections') || '[]');
      localStorage.setItem('leg_offline_inspections', JSON.stringify([...existing, newInspection]));
      setOfflineQueueCount(prev => prev + 1);
      setNotification(`Inspection saved offline. Will sync when online.`);
    } else {
      setInspections(prev => [newInspection, ...prev]);
      setNotification(`Inspection ${newInspection.inspectionNumber} submitted successfully.`);
    }
  };

  const approveReport = (reportId: string) => {
    setInspections(prev => prev.map(i => i.id === reportId ? { ...i, supervisorApproved: true } : i));
    setNotification(`Report ${reportId} approved by Supervisor!`);
  };

  const updateInspection = (id: string, data: Partial<Inspection>) => {
    setInspections(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };

  const addFinding = (finding: Finding) => {
    setFindings(prev => [finding, ...prev]);
  };

  const updateFinding = (id: string, data: Partial<Finding>) => {
    setFindings(prev => prev.map(f => f.id === id ? { ...f, ...data } : f));
  };

  const addWorkOrder = (workOrder: WorkOrder) => {
    setWorkOrders(prev => [workOrder, ...prev]);
  };

  const updateWorkOrder = (id: string, data: Partial<WorkOrder>) => {
    setWorkOrders(prev => prev.map(w => w.id === id ? { ...w, ...data } : w));
  };

  const addCertificate = (certificate: Certificate) => {
    setCertificates(prev => [certificate, ...prev]);
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addAuditLog = (log: Omit<AuditLog, 'id' | 'createdAt'>) => {
    const newLog: AuditLog = {
      ...log,
      id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const addReport = (report: Report) => {
    setReports(prev => [report, ...prev]);
  };

  const addChecklistTemplate = (template: ChecklistTemplate) => {
    setChecklistTemplates(prev => [template, ...prev]);
  };

  const updateChecklistTemplate = (id: string, data: Partial<ChecklistTemplate>) => {
    setChecklistTemplates(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  };

  const triggerSyncOfflineQueue = () => {
    const offlineInspections = JSON.parse(localStorage.getItem('leg_offline_inspections') || '[]');
    if (offlineInspections.length === 0) {
      setNotification('No offline data to sync.');
      return;
    }
    setInspections(prev => [...offlineInspections, ...prev]);
    localStorage.removeItem('leg_offline_inspections');
    setOfflineQueueCount(0);
    setNotification(`Synced ${offlineInspections.length} offline inspection(s).`);
  };

  return (
    <AppContext.Provider
      value={{
        activeView, setActiveView,
        sidebarCollapsed, setSidebarCollapsed,
        companies, users, engineers, parks, rides, inspections, findings, workOrders,
        maintenanceRecords, certificates, notifications, auditLogs, reports, checklistTemplates,
        selectedPark, setSelectedPark,
        selectedRide, setSelectedRide,
        selectedInspection, setSelectedInspection,
        darkMode, setDarkMode,
        isOfflineMode, setIsOfflineMode,
        offlineQueueCount,
         globalSearchOpen, setGlobalSearchOpen,
         notification, setNotification,
         showCreateWorkOrderModal, setShowCreateWorkOrderModal,
        addInspection, updateInspection,
        addFinding, updateFinding,
        addWorkOrder, updateWorkOrder,
        addCertificate,
        addNotification, markNotificationRead,
        addAuditLog,
        addReport,
        addChecklistTemplate, updateChecklistTemplate,
        triggerSyncOfflineQueue,
        role, setRole,
        isMobileFrame, setIsMobileFrame,
        addInspectionReport: addInspection,
        approveReport,
        qrModalRide, setQrModalRide,
        pdfModalReport, setPdfModalReport,
        aiModalPhoto, setAiModalPhoto,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
