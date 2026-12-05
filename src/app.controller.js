import connectDB from "./DB/connection.js";
import presenceRouter from './Modules/presence/presence.routes.js';
import userRouter from './Modules/Users/users.routes.js';
import projectRouter from './Modules/projects/projects.routes.js';
import taskRouter from './Modules/tasks/tasks.routes.js';
import documentRouter from './Modules/documents/documents.routes.js';
import departmentRouter from './Modules/departments/departments.routes.js';
import companyRouter from './Modules/company/company.routes.js';
import assetRouter from './Modules/assets/assets.routes.js';
import auditLogRouter from './Modules/auditLogs/auditLogs.routes.js';
import notificationRouter from './Modules/notifications/notifications.routes.js';
import dashboardRouter from './Modules/dashboard/dashboard.routes.js';
import authRouter from './Modules/auth/auth.routes.js';

const bootstrap = async (app, express) => {
  // Parse incoming JSON requests
  app.use(express.json());

  // Connect to database
  await connectDB();

  // Mount presence routes
  app.use('/api/v1/presence', presenceRouter);
  app.use('/api/v1/users', userRouter);
  app.use('/api/v1/projects', projectRouter);
  app.use('/api/v1/tasks', taskRouter);
  app.use('/api/v1/documents', documentRouter);
  app.use('/api/v1/departments', departmentRouter);
  app.use('/api/v1/company', companyRouter);
  app.use('/api/v1/assets', assetRouter);
  app.use('/api/v1/audit-logs', auditLogRouter);
  app.use('/api/v1/notifications', notificationRouter);
  app.use('/api/v1/dashboard', dashboardRouter);
  app.use('/api/v1/auth', authRouter);

  // Default welcome route
  app.get("/", (req, res) => {
    res.json({ message: "Welcome to Virtual Enterprise API!" });
  });

  // Handle invalid/unsupported endpoints
  app.use('{*splat}', (req, res) => {
    res.status(404).json({ message: "In-valid endpoint" });
  });
};

export default bootstrap;