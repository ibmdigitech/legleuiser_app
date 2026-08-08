import { PrismaClient, Role, UserStatus, Plan, ParkStatus, RideStatus, RideCategory, RiskLevel, InspectionStatus, OverallStatus, FindingStatus, WorkOrderStatus, MaintenanceFrequency, CertificateStatus, AuditAction, ReportType, ReportFormat, SyncStatus } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding LEG Inspect Pro database...');

  const company = await prisma.company.upsert({
    where: { id: 'comp-1' },
    update: {},
    create: {
      id: 'comp-1',
      name: 'Universal Thrills Enterprise',
      plan: Plan.basic,
      address: '123 Theme Park Blvd',
      city: 'Orlando',
      country: 'USA',
      contactPerson: 'Sarah Jenkins',
      contactEmail: 'admin@leginspect.com',
      contactPhone: '+1 555 0100',
      status: 'active',
      parksCount: 2,
    },
  });

  console.log('Company created:', company.name);

  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { id: 'user-admin' },
    update: {},
    create: {
      id: 'user-admin',
      email: 'admin@leginspect.com',
      passwordHash: hashedPassword,
      name: 'Sarah Jenkins',
      role: Role.admin,
      companyId: company.id,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      assignedParkIds: ['park-1', 'park-2'],
      status: UserStatus.active,
    },
  });

  const supervisor = await prisma.user.upsert({
    where: { id: 'user-supervisor' },
    update: {},
    create: {
      id: 'user-supervisor',
      email: 'marcus.vance@universalthrills.com',
      passwordHash: hashedPassword,
      name: 'Marcus Vance',
      role: Role.supervisor,
      companyId: company.id,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      assignedParkIds: ['park-1', 'park-2'],
      status: UserStatus.active,
    },
  });

  const engineer = await prisma.user.upsert({
    where: { id: 'user-engineer' },
    update: {},
    create: {
      id: 'user-engineer',
      email: 'alex.carter@leginspect.com',
      passwordHash: hashedPassword,
      name: 'Alex Carter',
      role: Role.engineer,
      companyId: company.id,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      assignedParkIds: ['park-1'],
      specialization: 'Mechanical & Hydraulic Systems',
      certifications: ['ASTM F24 Level 3', 'NDT Inspector', 'Hydraulic Specialist'],
      phone: '+1 (555) 123-4567',
      status: UserStatus.active,
    },
  });

  const client = await prisma.user.upsert({
    where: { id: 'user-client' },
    update: {},
    create: {
      id: 'user-client',
      email: 'david.miller@altonkingdom.com',
      passwordHash: hashedPassword,
      name: 'David Miller',
      role: Role.client,
      companyId: company.id,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      assignedParkIds: ['park-1'],
      status: UserStatus.active,
    },
  });

  console.log('Users created: admin, supervisor, engineer, client');

  const park1 = await prisma.park.upsert({
    where: { id: 'park-1' },
    update: {},
    create: {
      id: 'park-1',
      companyId: company.id,
      name: 'Alton Kingdom Theme Park',
      location: 'Orlando, Florida, USA',
      address: '123 Theme Park Blvd, Orlando, FL 32830',
      city: 'Orlando',
      country: 'USA',
      contactPerson: 'Sarah Jenkins',
      contactPhone: '+1 555 0101',
      contactEmail: 'alton@leginspect.com',
      operatingHours: '08:00 - 22:00',
      status: ParkStatus.active,
      logo: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=150&auto=format&fit=crop&q=80',
      images: ['https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&auto=format&fit=crop&q=80'],
      totalRides: 3,
      pendingInspections: 1,
      criticalIssues: 1,
      assignedEngineers: 1,
    },
  });

  const park2 = await prisma.park.upsert({
    where: { id: 'park-2' },
    update: {},
    create: {
      id: 'park-2',
      companyId: company.id,
      name: 'Aqua Loop Water Park',
      location: 'Dubai, UAE',
      address: 'Dubai Marina, Dubai, UAE',
      city: 'Dubai',
      country: 'UAE',
      contactPerson: 'Marcus Vance',
      contactPhone: '+971 555 0102',
      contactEmail: 'aqua@leginspect.com',
      operatingHours: '09:00 - 21:00',
      status: ParkStatus.active,
      logo: 'https://images.unsplash.com/photo-1582650625119-3a31f8418b0d?w=150&auto=format&fit=crop&q=80',
      images: ['https://images.unsplash.com/photo-1582650625119-3a31f8418b0d?w=600&auto=format&fit=crop&q=80'],
      totalRides: 0,
      pendingInspections: 0,
      criticalIssues: 0,
      assignedEngineers: 0,
    },
  });

  console.log('Parks created:', park1.name, park2.name);

  const ride1 = await prisma.ride.upsert({
    where: { id: 'ride-101' },
    update: {},
    create: {
      id: 'ride-101',
      companyId: company.id,
      parkId: park1.id,
      name: 'HyperCoaster 3000',
      rideId: 'HC-3000',
      assetNumber: 'AST-101',
      qrCodeId: 'LEG-RIDE-101-HC3K',
      category: RideCategory.COASTER,
      manufacturer: 'Intamin AG',
      model: 'Lift Coaster 1000',
      serialNumber: 'INT-2021-992A',
      installationDate: new Date('2021-03-15'),
      commissioningDate: new Date('2021-06-01'),
      location: 'Zone A - North',
      capacity: 24,
      status: RideStatus.MAINTENANCE_REQUIRED,
      riskLevel: RiskLevel.HIGH,
      lastInspection: new Date('2026-08-05'),
      nextInspection: new Date('2026-08-06'),
      maintenanceDue: new Date('2026-08-07'),
      images: ['https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&auto=format&fit=crop&q=80'],
      documents: [],
      technicalDrawings: [],
      manuals: [],
      certificates: [],
      previousReports: [],
      riskScore: 78,
    },
  });

  const ride2 = await prisma.ride.upsert({
    where: { id: 'ride-102' },
    update: {},
    create: {
      id: 'ride-102',
      companyId: company.id,
      parkId: park1.id,
      name: 'Sky Titan Drop Tower',
      rideId: 'STDT-200',
      assetNumber: 'AST-102',
      qrCodeId: 'LEG-RIDE-102-STDT',
      category: RideCategory.DROP_TOWER,
      manufacturer: 'Funtime GmbH',
      model: 'Star Flyer 100',
      serialNumber: 'FUN-2022-441B',
      installationDate: new Date('2022-01-10'),
      commissioningDate: new Date('2022-04-01'),
      location: 'Zone B - Center',
      capacity: 16,
      status: RideStatus.operational,
      riskLevel: RiskLevel.LOW,
      lastInspection: new Date('2026-08-06'),
      nextInspection: new Date('2026-08-07'),
      maintenanceDue: new Date('2026-08-13'),
      images: ['https://images.unsplash.com/photo-1561484930-998b6a7b22e8?w=600&auto=format&fit=crop&q=80'],
      documents: [],
      technicalDrawings: [],
      manuals: [],
      certificates: [],
      previousReports: [],
      riskScore: 12,
    },
  });

  const ride3 = await prisma.ride.upsert({
    where: { id: 'ride-103' },
    update: {},
    create: {
      id: 'ride-103',
      companyId: company.id,
      parkId: park1.id,
      name: 'Ferris Wheel Supreme',
      rideId: 'FWS-50',
      assetNumber: 'AST-103',
      qrCodeId: 'LEG-RIDE-103-FWS',
      category: RideCategory.FERRIS_WHEEL,
      manufacturer: 'Vekoma',
      model: 'Ferris Wheel 40',
      serialNumber: 'VEK-2019-108C',
      installationDate: new Date('2019-05-20'),
      commissioningDate: new Date('2019-07-01'),
      location: 'Zone C - South',
      capacity: 32,
      status: RideStatus.OPERATIONAL,
      riskLevel: RiskLevel.LOW,
      lastInspection: new Date('2026-08-05'),
      nextInspection: new Date('2026-08-06'),
      maintenanceDue: new Date('2026-08-12'),
      images: ['https://images.unsplash.com/photo-1516939884455-1445c8652f83?w=600&auto=format&fit=crop&q=80'],
      documents: [],
      technicalDrawings: [],
      manuals: [],
      certificates: [],
      previousReports: [],
      riskScore: 25,
    },
  });

  console.log('Rides created:', ride1.name, ride2.name, ride3.name);

  const template = await prisma.checklistTemplate.upsert({
    where: { id: 'tpl-001' },
    update: {},
    create: {
      id: 'tpl-001',
      companyId: company.id,
      createdById: admin.id,
      name: 'Standard Coaster Daily Inspection',
      description: 'Comprehensive daily safety checklist for roller coaster attractions',
      rideType: 'Coaster',
      version: '2.1.0',
      frequency: MaintenanceFrequency.DAILY,
      status: 'active',
      sections: [],
    },
  });

  console.log('Checklist template created:', template.name);

  const inspection = await prisma.inspection.upsert({
    where: { id: 'insp-001' },
    update: {},
    create: {
      id: 'insp-001',
      companyId: company.id,
      inspectionNumber: 'INS-2026-001',
      reportNumber: 'REP-2026-001',
      parkId: park1.id,
      parkName: park1.name,
      rideId: ride2.id,
      rideName: ride2.name,
      templateId: template.id,
      templateVersion: '1.0',
      engineerId: engineer.id,
      engineerName: engineer.name,
      supervisorId: supervisor.id,
      supervisorName: supervisor.name,
      status: InspectionStatus.APPROVED,
      assignedDate: new Date('2026-08-06'),
      scheduledDate: new Date('2026-08-06'),
      weather: 'Sunny, 28°C, Wind 8 km/h',
      inspectionDate: new Date('2026-08-06T08:30:00Z'),
      gps: { lat: 28.3768, lng: -81.5702 },
      checklist: [],
      findings: [],
      overallStatus: OverallStatus.PASSED,
      riskLevel: RiskLevel.PASS,
      recommendedActions: ['Routine daily inspection completed. All 16 safety interlocks operational.'],
      engineerSignature: engineer.name,
      customerSignature: client.name,
      customerName: client.name,
      customerTitle: 'VP Theme Park Operations',
      photos: [],
      notes: '',
      supervisorApproved: true,
      approvedBy: supervisor.id,
      approvedAt: new Date('2026-08-06T09:00:00Z'),
      isOfflineSync: false,
      syncStatus: SyncStatus.SYNCED,
    },
  });

  console.log('Inspection created:', inspection.inspectionNumber);

  const finding = await prisma.finding.upsert({
    where: { id: 'find-1' },
    update: {},
    create: {
      id: 'find-1',
      companyId: company.id,
      parkId: park1.id,
      parkName: park1.name,
      rideId: ride1.id,
      rideName: ride1.name,
      inspectionId: inspection.id,
      checklistItemId: 'chk-3',
      category: 'Hydraulic System',
      description: 'Minor hydraulic fluid weep detected near Car 2 secondary restraint cylinder fitting.',
      photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
      aiDefectTag: 'Hydraulic Fluid Leak / Fitting Degradation',
      aiConfidence: 0.94,
      severity: RiskLevel.HIGH,
      status: FindingStatus.IN_PROGRESS,
      recommendation: 'Replace O-ring seal & high-pressure fitting hose assembly. Recalibrate restraint pressure.',
      recommendedAction: 'Replace O-ring seal & high-pressure fitting hose assembly. Recalibrate restraint pressure.',
      correctiveAction: 'Replace O-ring seal & high-pressure fitting hose assembly. Recalibrate restraint pressure.',
      responsiblePersonId: engineer.id,
      responsiblePersonName: engineer.name,
      dueDate: new Date('2026-08-07'),
      targetDate: new Date('2026-08-07'),
      workOrderId: 'wo-501',
    },
  });

  console.log('Finding created:', finding.findingNumber);

  const workOrder = await prisma.workOrder.upsert({
    where: { id: 'wo-501' },
    update: {},
    create: {
      id: 'wo-501',
      companyId: company.id,
      jobId: 'JOB-2026-8801',
      parkId: park1.id,
      parkName: park1.name,
      rideId: ride1.id,
      rideName: ride1.name,
      findingId: finding.id,
      description: 'Scheduled Daily Hydraulic & Restraint Safety Checklist Allocation.',
      partsRequired: ['O-Ring Hose Assembly #HYD-221', 'ISO VG 46 Hydraulic Fluid 5L'],
      estimatedHours: 3.5,
      priority: RiskLevel.HIGH,
      status: WorkOrderStatus.ASSIGNED,
      assignedToId: engineer.id,
      assignedToName: engineer.name,
      engineerId: engineer.id,
      engineerName: engineer.name,
      beforePhoto: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
      dueDate: new Date('2026-08-07'),
      targetDate: new Date('2026-08-07'),
    },
  });

  console.log('Work order created:', workOrder.jobId);

  const report = await prisma.report.upsert({
    where: { id: 'rep-001' },
    update: {},
    create: {
      id: 'rep-001',
      companyId: company.id,
      reportNumber: 'REP-2026-0806-01',
      parkId: park1.id,
      parkName: park1.name,
      rideId: ride2.id,
      rideName: ride2.name,
      inspectionId: inspection.id,
      type: ReportType.INSPECTION,
      format: ReportFormat.PDF,
      generatedById: engineer.id,
      generatedByName: engineer.name,
      generatedAt: new Date('2026-08-06T10:30:00Z'),
      url: '#',
      filters: {},
    },
  });

  console.log('Report created:', report.reportNumber);

  const certificate = await prisma.certificate.upsert({
    where: { id: 'cert-001' },
    update: {},
    create: {
      id: 'cert-001',
      companyId: company.id,
      parkId: park1.id,
      parkName: park1.name,
      rideId: ride2.id,
      rideName: ride2.name,
      inspectionId: inspection.id,
      inspectionNumber: inspection.inspectionNumber,
      issueDate: new Date('2026-08-06'),
      expiryDate: new Date('2027-08-06'),
      inspectorId: engineer.id,
      inspectorName: engineer.name,
      supervisorId: supervisor.id,
      supervisorName: supervisor.name,
      status: CertificateStatus.ACTIVE,
      verificationToken: 'token-' + Date.now(),
    },
  });

  console.log('Certificate created:', certificate.id);

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      userName: admin.name,
      userRole: admin.role,
      companyId: company.id,
      action: AuditAction.CREATE,
      entity: 'seed',
      entityId: 'seed-001',
      entityName: 'Database Seed',
      changes: { company: company.name },
      metadata: {},
    },
  });

  console.log('Seed completed successfully!');
  console.log('');
  console.log('========================================');
  console.log('SEED CREDENTIALS (DEVELOPMENT ONLY)');
  console.log('========================================');
  console.log('Admin:       admin@leginspect.com / password123');
  console.log('Supervisor:  marcus.vance@universalthrills.com / password123');
  console.log('Engineer:    alex.carter@leginspect.com / password123');
  console.log('Client:      david.miller@altonkingdom.com / password123');
  console.log('========================================');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
