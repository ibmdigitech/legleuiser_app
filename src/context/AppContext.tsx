import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  UserRole, ActiveView, AmusementPark, Ride, Inspection, Finding,
  WorkOrder, MaintenanceRecord, Certificate, Notification, AuditLog,
  Report, ChecklistTemplate, Company
} from '../types';
import {
  mockParks, mockRides, mockReports, mockFindings, mockWorkOrders,
  mockCompanies, standardChecklistItems
} from '../data/mockData';

export interface AppContextType {
  // Navigation
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (val: boolean) => void;

  // Data
  companies: Company[];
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

  // Selection
  selectedPark: AmusementPark;
  setSelectedPark: (park: AmusementPark) => void;
  selectedRide: Ride | null;
  setSelectedRide: (ride: Ride | null) => void;
  selectedInspection: Inspection | null;
  setSelectedInspection: (inspection: Inspection | null) => void;

  // UI State
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  isOfflineMode: boolean;
  setIsOfflineMode: (val: boolean) => void;
  offlineQueueCount: number;
  globalSearchOpen: boolean;
  setGlobalSearchOpen: (val: boolean) => void;
  notification: string | null;
  setNotification: (msg: string | null) => void;
  showCreateWorkOrderModal: boolean;
  setShowCreateWorkOrderModal: (val: boolean) => void;

  // Mutations
  addInspection: (inspection: Inspection) => void;
  updateInspection: (id: string, data: Partial<Inspection>) => void;
  addFinding: (finding: Finding) => void;
  updateFinding: (id: string, data: Partial<Finding>) => void;
  addWorkOrder: (workOrder: WorkOrder) => void;
  updateWorkOrder: (id: string, data: Partial<WorkOrder>) => void;
  addCertificate: (certificate: Certificate) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  addAuditLog: (log: Omit<AuditLog, 'id' | 'createdAt'>) => void;
  addReport: (report: Report) => void;
  addChecklistTemplate: (template: ChecklistTemplate) => void;
  updateChecklistTemplate: (id: string, data: Partial<ChecklistTemplate>) => void;

  // Offline
  triggerSyncOfflineQueue: () => void;

  // Backward compatible aliases
  role: UserRole;
  setRole: (role: UserRole) => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  addInspectionReport: (report: Inspection) => void;
  approveReport: (reportId: string) => void;
  qrModalRide: Ride | null;
  setQrModalRide: (ride: Ride | null) => void;
  pdfModalReport: Inspection | null;
  setPdfModalReport: (report: Inspection | null) => void;
  aiModalPhoto: { url: string; rideName: string } | null;
  setAiModalPhoto: (data: { url: string; rideName: string } | null) => void;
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
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);
  const [parks, setParks] = useState<AmusementPark[]>(mockParks);
  const [rides, setRides] = useState<Ride[]>(mockRides);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [findings, setFindings] = useState<Finding[]>(mockFindings);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [checklistTemplates, setChecklistTemplates] = useState<ChecklistTemplate[]>([]);

  const [selectedPark, setSelectedPark] = useState<AmusementPark>(mockParks[0]);
  const [selectedRide, setSelectedRide] = useState<Ride | null>(mockRides[0]);
  const [selectedInspection, setSelectedInspection] = useState<Inspection | null>(null);

  const role = user?.role || 'engineer';

  const setRole = (newRole: UserRole) => {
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

  const addInspectionReport = (report: Inspection) => {
    addInspection(report);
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
        companies, parks, rides, inspections, findings, workOrders,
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
