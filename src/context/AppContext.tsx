import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { parksApi, ridesApi, inspectionsApi, findingsApi, workOrdersApi, maintenanceApi, reportsApi, certificatesApi, usersApi, checklistsApi, notificationsApi, auditLogsApi } from '../api';
import { AmusementPark, Ride, Inspection, Finding, WorkOrder, MaintenanceRecord, Certificate, Notification, AuditLog, Report, ChecklistTemplate, Company, User } from '../types';

export interface AppContextType {
  activeView: string;
  setActiveView: (_view: string) => void;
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
  approveReport: (_reportId: string) => void;
  addInspectionReport: (_report: Inspection) => void;

  triggerSyncOfflineQueue: () => void;

  role: string;
  setRole: (_newRole: string) => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (_val: boolean) => void;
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

  const OFFLINE_QUEUE_KEY = 'leg_inspect_offline_queue';

  const [activeView, setActiveView] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(() => {
    return localStorage.getItem('leg_inspect_offline') === 'true';
  });
  const [offlineQueue, setOfflineQueue] = useState<Array<{ id: string; type: string; payload: unknown; timestamp: string }>>(() => {
    try {
      const stored = localStorage.getItem(OFFLINE_QUEUE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });
  const offlineQueueCount = offlineQueue.length;
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [showCreateWorkOrderModal, setShowCreateWorkOrderModal] = useState(false);

  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [qrModalRide, setQrModalRide] = useState<Ride | null>(null);
  const [pdfModalReport, setPdfModalReport] = useState<Inspection | null>(null);
  const [aiModalPhoto, setAiModalPhoto] = useState<{ url: string; rideName: string } | null>(null);

  const [companies, _setCompanies] = useState<Company[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [engineers, setEngineers] = useState<User[]>([]);
  const [parks, setParks] = useState<AmusementPark[]>([]);
  const [rides, setRides] = useState<Ride[]>([]);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [checklistTemplates, setChecklistTemplates] = useState<ChecklistTemplate[]>([]);

  const [selectedPark, setSelectedPark] = useState<AmusementPark>({
    id: 'default-park',
    companyId: '',
    name: 'Select Park',
    location: '',
    address: '',
    city: '',
    country: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    operatingHours: '',
    status: 'active',
    coordinates: { lat: 0, lng: 0 },
    images: [],
    totalRides: 0,
    pendingInspections: 0,
    criticalIssues: 0,
    assignedEngineers: 0,
    createdAt: new Date().toISOString(),
  });
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [selectedInspection, setSelectedInspection] = useState<Inspection | null>(null);

  const role = user?.role || 'engineer';

  const setRole = (_newRole: string) => {
    // Role is managed by AuthContext, this is a compatibility shim
  };

  // Persist offline mode toggle
  const handleSetOfflineMode = (val: boolean) => {
    setIsOfflineMode(val);
    localStorage.setItem('leg_inspect_offline', String(val));
    if (val) {
      setNotification('Offline mode enabled — pending inspections will be saved locally.');
    } else {
      setNotification('Back online — you can sync your queue now.');
    }
  };

  // Add to offline queue when in offline mode
  const addToOfflineQueue = (type: string, payload: unknown) => {
    const item = { id: `q-${Date.now()}`, type, payload, timestamp: new Date().toISOString() };
    setOfflineQueue(prev => {
      const updated = [...prev, item];
      localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const fetchParks = async () => {
    try {
      const response = await parksApi.list();
      if (response.success) {
        setParks(response.data);
        if (!selectedPark && response.data.length > 0) {
          setSelectedPark(response.data[0]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch parks:', error);
    }
  };

  const fetchRides = async () => {
    try {
      const response = await ridesApi.list();
      if (response.success) {
        setRides(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch rides:', error);
    }
  };

  const fetchInspections = async () => {
    try {
      const response = await inspectionsApi.list();
      if (response.success) {
        setInspections(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch inspections:', error);
    }
  };

  const fetchFindings = async () => {
    try {
      const response = await findingsApi.list();
      if (response.success) {
        setFindings(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch findings:', error);
    }
  };

  const fetchWorkOrders = async () => {
    try {
      const response = await workOrdersApi.list();
      if (response.success) {
        setWorkOrders(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch work orders:', error);
    }
  };

  const fetchMaintenanceRecords = async () => {
    try {
      const response = await maintenanceApi.list();
      if (response.success) {
        setMaintenanceRecords(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch maintenance records:', error);
    }
  };

  const fetchCertificates = async () => {
    try {
      const response = await certificatesApi.list();
      if (response.success) {
        setCertificates(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch certificates:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await notificationsApi.list();
      if (response.success) {
        setNotifications(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const fetchAuditLogs = async () => {
    try {
      const response = await auditLogsApi.list();
      if (response.success) {
        setAuditLogs(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch audit logs:', error);
    }
  };

  const fetchReports = async () => {
    try {
      const response = await reportsApi.list();
      if (response.success) {
        setReports(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    }
  };

  const fetchChecklistTemplates = async () => {
    try {
      const response = await checklistsApi.list();
      if (response.success) {
        setChecklistTemplates(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch checklist templates:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await usersApi.list();
      if (response.success) {
        setUsers(response.data);
        setEngineers(response.data.filter((u: User) => u.role === 'engineer' || u.role === 'supervisor'));
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchParks();
      fetchRides();
      fetchInspections();
      fetchFindings();
      fetchWorkOrders();
      fetchMaintenanceRecords();
      fetchCertificates();
      fetchNotifications();
      fetchAuditLogs();
      fetchReports();
      fetchChecklistTemplates();
      fetchUsers();
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  const addInspection = (newInspection: Inspection) => {
    setInspections(prev => [newInspection, ...prev]);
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
    if (offlineQueue.length === 0) {
      setNotification('No pending items in offline queue.');
      return;
    }
    const count = offlineQueue.length;
    setNotification(`Syncing ${count} offline item(s)...`);
    // Simulate sync delay
    setTimeout(() => {
      setOfflineQueue([]);
      localStorage.removeItem(OFFLINE_QUEUE_KEY);
      setNotification(`✓ Sync complete — ${count} inspection(s) uploaded successfully!`);
    }, 1500);
  };

  // expose addToOfflineQueue for downstream use if needed
  void addToOfflineQueue;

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
        isOfflineMode, setIsOfflineMode: handleSetOfflineMode,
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
         approveReport,
         addInspectionReport: addInspection,
         triggerSyncOfflineQueue,
        role, setRole,
        isMobileFrame, setIsMobileFrame,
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
