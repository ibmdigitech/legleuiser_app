import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import { env } from './utils/env.js';
import { prisma } from './utils/prisma.js';
import authRoutes from './routes/auth.js';
import parksRoutes from './routes/parks.js';
import ridesRoutes from './routes/rides.js';
import inspectionsRoutes from './routes/inspections.js';
import findingsRoutes from './routes/findings.js';
import workOrdersRoutes from './routes/workOrders.js';
import maintenanceRoutes from './routes/maintenance.js';
import reportsRoutes from './routes/reports.js';
import certificatesRoutes from './routes/certificates.js';
import usersRoutes from './routes/users.js';
import checklistsRoutes from './routes/checklists.js';
import notificationsRoutes from './routes/notifications.js';
import auditLogsRoutes from './routes/auditLogs.js';
import { corsOptions } from './middleware/cors.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https:"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

app.use(cors(corsOptions));

app.use(express.json({ limit: '10kb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests. Please try again later.', code: 'RATE_LIMIT_EXCEEDED' },
});
app.use('/api/', limiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many authentication attempts. Please try again later.', code: 'AUTH_RATE_LIMIT_EXCEEDED' },
});

const pgSession = connectPgSimple(session);
app.use(
  session({
    store: new pgSession({ pool: prisma, tableName: 'session' }),
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'LEG Inspect Pro API is running', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/parks', parksRoutes);
app.use('/api/rides', ridesRoutes);
app.use('/api/inspections', inspectionsRoutes);
app.use('/api/findings', findingsRoutes);
app.use('/api/work-orders', workOrdersRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/certificates', certificatesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/checklists', checklistsRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/audit-logs', auditLogsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = env.port;
app.listen(PORT, () => {
  console.log(`LEG Inspect Pro API running on http://localhost:${PORT}`);
});
