export type ActiveView = 'landing' | 'dashboard' | 'inspections' | 'findings' | 'work_orders' | 'maintenance' | 'map' | 'parks' | 'rides' | 'ride_profile' | 'checklists' | 'engineers' | 'clients' | 'reports' | 'analytics' | 'notifications' | 'audit_logs' | 'settings' | 'ai_studio' | 'admin' | 'engineer' | 'supervisor' | 'client';

export type UserRole = 'admin' | 'supervisor' | 'engineer' | 'client';

export type RiskLevel = 'critical' | 'high' | 'medium' | 'low' | 'pass';

export type InspectionStatus = 'assigned' | 'started' | 'in_progress' | 'submitted' | 'review' | 'approved' | 'rejected' | 'closed';

export type WorkOrderStatus = 'open' | 'assigned' | 'in_progress' | 'waiting_parts' | 'completed' | 'cancelled';

export type FindingStatus = 'open' | 'assigned' | 'in_progress' | 'waiting' | 'resolved' | 'verified' | 'closed';

export type MaintenanceFrequency = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'custom';

export type CertificateStatus = 'active' | 'expired' | 'pending' | 'revoked';

export type NotificationType = 'inspection_assigned' | 'inspection_due' | 'inspection_overdue' | 'critical_finding' | 'work_order_assigned' | 'maintenance_due' | 'report_approved' | 'report_rejected' | 'certificate_expiring';

export type AuditAction = 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'APPROVE' | 'REJECT' | 'SUBMIT' | 'EXPORT' | 'DOWNLOAD' | 'ASSIGN' | 'SYNC';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId: string;
  companyName: string;
  avatar?: string;
  assignedParkIds: string[];
  assignedRideIds?: string[];
  specialization?: string;
  certifications?: string[];
  phone?: string;
  employeeId?: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  plan: 'basic' | 'professional' | 'enterprise';
  address?: string;
  city?: string;
  country?: string;
  contactPerson?: string;
  contactEmail?: string;
  contactPhone?: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
}

export interface AmusementPark {
  id: string;
  companyId: string;
  name: string;
  location: string;
  address: string;
  city: string;
  country: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  operatingHours: string;
  status: 'active' | 'inactive' | 'maintenance';
  coordinates: { lat: number; lng: number };
  logo?: string;
  images: string[];
  totalRides: number;
  pendingInspections: number;
  criticalIssues: number;
  assignedEngineers: number;
  createdAt: string;
}

export interface Ride {
  id: string;
  parkId: string;
  parkName: string;
  companyId: string;
  name: string;
  rideId: string;
  assetNumber: string;
  qrCodeId: string;
  category: 'Coaster' | 'Water Slide' | 'Drop Tower' | 'Ferris Wheel' | 'Flat Ride' | 'Kiddie Ride';
  manufacturer: string;
  model: string;
  serialNumber: string;
  installationDate: string;
  commissioningDate: string;
  location: string;
  capacity: number;
  status: 'operational' | 'maintenance_required' | 'out_of_service' | 'inspected_today';
  riskLevel: RiskLevel;
  lastInspection: string;
  nextInspection: string;
  maintenanceDue: string;
  images: string[];
  documents: string[];
  technicalDrawings: string[];
  manuals: string[];
  certificates: string[];
  previousReports: string[];
  riskScore: number;
  coordinates: { lat: number; lng: number };
  createdAt: string;
}

export interface ChecklistSection {
  id: string;
  name: string;
  order: number;
  items: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  sectionId: string;
  question: string;
  description: string;
  type: 'pass_fail' | 'yes_no' | 'numeric' | 'text' | 'dropdown' | 'multiple_choice' | 'photo_required' | 'signature_required';
  required: boolean;
  riskLevel: RiskLevel;
  expectedValue?: string;
  min?: number;
  max?: number;
  unit?: string;
  photoRequired: boolean;
  findingRequired: boolean;
  helpText?: string;
  options?: string[];
  order: number;
}

export interface ChecklistTemplate {
  id: string;
  name: string;
  description: string;
  rideType: string;
  version: string;
  frequency: MaintenanceFrequency;
  status: 'active' | 'inactive';
  sections: ChecklistSection[];
  createdBy: string;
  approvedBy?: string;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string;
}

export interface Inspection {
  id: string;
  inspectionNumber: string;
  companyId: string;
  companyName: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  templateId: string;
  templateVersion: string;
  engineerId: string;
  engineerName: string;
  supervisorId?: string;
  supervisorName?: string;
  status: InspectionStatus;
  assignedDate: string;
  startedDate?: string;
  submittedDate?: string;
  reviewedDate?: string;
  completedDate?: string;
  scheduledDate: string;
  weather: string;
  gps: { lat: number; lng: number };
  checklist: ChecklistItem[];
  findings: Finding[];
  overallStatus: 'passed' | 'passed_with_findings' | 'failed';
  riskLevel: RiskLevel;
  recommendedActions: string[];
  engineerSignature?: string;
  customerSignature?: string;
  customerName?: string;
  customerTitle?: string;
  photos: string[];
  notes: string;
  supervisorApproved: boolean;
  approvedBy?: string;
  approvedAt?: string;
  reportUrl?: string;
  certificateUrl?: string;
  isOfflineSync: boolean;
  syncStatus: 'synced' | 'pending' | 'failed';
  createdAt: string;
  updatedAt: string;
}

export interface Finding {
  id: string;
  findingNumber: string;
  inspectionId: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  checklistItemId?: string;
  category: string;
  description: string;
  severity: RiskLevel;
  status: FindingStatus;
  photoUrl: string;
  aiDefectTag?: string;
  aiConfidence?: number;
  recommendation: string;
  correctiveAction: string;
  responsiblePersonId?: string;
  responsiblePersonName?: string;
  dueDate: string;
  completedDate?: string;
  verifiedDate?: string;
  workOrderId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrder {
  id: string;
  jobId: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  findingId?: string;
  description: string;
  priority: RiskLevel;
  status: WorkOrderStatus;
  assignedToId: string;
  assignedToName: string;
  supervisorId?: string;
  partsRequired: string[];
  estimatedHours: number;
  actualHours?: number;
  startDate?: string;
  dueDate: string;
  completionDate?: string;
  beforePhoto?: string;
  afterPhoto?: string;
  completionNotes?: string;
  signature?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaintenanceRecord {
  id: string;
  recordNumber: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  type: 'preventive' | 'corrective' | 'predictive';
  frequency: MaintenanceFrequency;
  description: string;
  performedById: string;
  performedByName: string;
  startDate: string;
  completionDate?: string;
  nextDueDate: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'overdue';
  partsUsed: string[];
  cost?: number;
  notes: string;
  photos: string[];
  createdAt: string;
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  inspectionId: string;
  inspectionNumber: string;
  issueDate: string;
  expiryDate: string;
  inspectorId: string;
  inspectorName: string;
  supervisorId?: string;
  supervisorName?: string;
  status: CertificateStatus;
  qrCodeUrl?: string;
  verificationToken: string;
  pdfUrl?: string;
  createdAt: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  companyId: string;
  parkId?: string;
  rideId?: string;
  inspectionId?: string;
  uploadedById: string;
  uploadedByName: string;
  size: number;
  mimeType: string;
  createdAt: string;
}

export interface Report {
  id: string;
  reportNumber: string;
  companyId: string;
  companyName: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  inspectionId: string;
  type: 'inspection' | 'finding' | 'maintenance' | 'certificate' | 'monthly_summary' | 'client_summary';
  format: 'pdf' | 'excel' | 'csv';
  generatedById: string;
  generatedByName: string;
  generatedAt: string;
  url: string;
  filters: Record<string, any>;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  metadata: Record<string, any>;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: AuditAction;
  entity: string;
  entityId: string;
  entityName?: string;
  changes: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  metadata: Record<string, any>;
  createdAt: string;
}

export interface GlobalSearchResult {
  type: 'park' | 'ride' | 'inspection' | 'finding' | 'work_order' | 'certificate' | 'engineer';
  id: string;
  title: string;
  subtitle: string;
  url: string;
  metadata: Record<string, any>;
}

export interface SaaSPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  engineersLimit: string;
  ridesLimit: string;
  features: string[];
  recommended?: boolean;
}

export type InspectionReport = Inspection;
export type UserProfile = User;

export interface AmusementPark {
  id: string;
  companyId: string;
  name: string;
  location: string;
  address: string;
  city: string;
  country: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  operatingHours: string;
  status: 'active' | 'inactive' | 'maintenance';
  coordinates: { lat: number; lng: number };
  logo?: string;
  images: string[];
  image?: string;
  totalRides: number;
  pendingInspections: number;
  criticalIssues: number;
  assignedEngineers: number;
  createdAt: string;
}

export interface Ride {
  id: string;
  parkId: string;
  parkName: string;
  companyId: string;
  name: string;
  rideId: string;
  assetNumber: string;
  qrCodeId: string;
  category: 'Coaster' | 'Water Slide' | 'Drop Tower' | 'Ferris Wheel' | 'Flat Ride' | 'Kiddie Ride';
  manufacturer: string;
  model: string;
  serialNumber: string;
  installationDate: string;
  installationYear?: number;
  commissioningDate: string;
  location: string;
  capacity: number;
  status: 'operational' | 'maintenance_required' | 'out_of_service' | 'inspected_today';
  riskLevel: RiskLevel;
  lastInspection: string;
  lastInspectedDate?: string;
  nextInspection: string;
  nextScheduledInspection?: string;
  maintenanceDue: string;
  images: string[];
  image?: string;
  documents: string[];
  technicalDrawings: string[];
  manuals: string[];
  certificates: string[];
  previousReports: string[];
  riskScore: number;
  coordinates: { lat: number; lng: number };
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  sectionId: string;
  question: string;
  title?: string;
  description: string;
  category?: string;
  type: 'pass_fail' | 'yes_no' | 'numeric' | 'text' | 'dropdown' | 'multiple_choice' | 'photo_required' | 'signature_required';
  required: boolean;
  riskLevel: RiskLevel;
  expectedValue?: string;
  min?: number;
  max?: number;
  unit?: string;
  photoRequired: boolean;
  findingRequired: boolean;
  helpText?: string;
  options?: string[];
  order: number;
  status?: 'pass' | 'fail' | 'na';
  notes?: string;
  photoUrl?: string;
}

export interface Inspection {
  id: string;
  inspectionNumber: string;
  reportNumber: string;
  companyId: string;
  companyName: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  templateId: string;
  templateVersion: string;
  engineerId: string;
  engineerName: string;
  supervisorId?: string;
  supervisorName?: string;
  status: InspectionStatus;
  assignedDate: string;
  startedDate?: string;
  submittedDate?: string;
  reviewedDate?: string;
  completedDate?: string;
  scheduledDate: string;
  weather: string;
  inspectionDate?: string;
  gps: { lat: number; lng: number };
  checklist: ChecklistItem[];
  findings: Finding[];
  overallStatus: 'passed' | 'passed_with_findings' | 'failed';
  riskLevel: RiskLevel;
  recommendedActions: string[];
  engineerSignature?: string;
  customerSignature?: string;
  customerName?: string;
  customerTitle?: string;
  photos: string[];
  notes: string;
  supervisorApproved: boolean;
  approvedBy?: string;
  approvedAt?: string;
  reportUrl?: string;
  certificateUrl?: string;
  isOfflineSync: boolean;
  syncStatus: 'synced' | 'pending' | 'failed';
  createdAt: string;
  updatedAt: string;
}

export interface Finding {
  id: string;
  findingNumber: string;
  inspectionId: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  checklistItemId?: string;
  category: string;
  description: string;
  severity: RiskLevel;
  status: FindingStatus;
  photoUrl: string;
  aiDefectTag?: string;
  aiConfidence?: number;
  recommendation: string;
  recommendedAction?: string;
  correctiveAction: string;
  responsiblePersonId?: string;
  responsiblePersonName?: string;
  dueDate: string;
  targetDate?: string;
  completedDate?: string;
  verifiedDate?: string;
  workOrderId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrder {
  id: string;
  jobId: string;
  companyId: string;
  parkId: string;
  parkName: string;
  rideId: string;
  rideName: string;
  findingId?: string;
  description: string;
  priority: RiskLevel;
  status: WorkOrderStatus;
  assignedToId: string;
  assignedToName: string;
  engineerId?: string;
  engineerName?: string;
  supervisorId?: string;
  partsRequired: string[];
  estimatedHours: number;
  actualHours?: number;
  startDate?: string;
  dueDate: string;
  targetDate?: string;
  completionDate?: string;
  beforePhoto?: string;
  afterPhoto?: string;
  completionNotes?: string;
  signature?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  plan: 'basic' | 'professional' | 'enterprise';
  address?: string;
  city?: string;
  country?: string;
  contactPerson?: string;
  contactEmail?: string;
  contactPhone?: string;
  status: 'active' | 'inactive' | 'suspended';
  parksCount?: number;
  createdAt: string;
}
