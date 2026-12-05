import mongoose from 'mongoose';

const getModelSafely = (modelName) => {
    return mongoose.models[modelName] || null;
};

export const getDashboardSummary = async (req, res) => {
    try {
        const CompanyModel = getModelSafely('Company');
        const DepartmentModel = getModelSafely('Department');
        const UserModel = getModelSafely('User');
        const ProjectModel = getModelSafely('Project');
        const TaskModel = getModelSafely('Task');
        const AssetModel = getModelSafely('Asset');
        const DocumentModel = getModelSafely('Document');
        const PresenceModel = getModelSafely('PresenceEvent') || getModelSafely('Presence');
        const NotificationModel = getModelSafely('Notification');
        const AuditLogModel = getModelSafely('AuditLog');

        const [
            companiesCount,
            departmentsCount,
            usersCount,
            projects,
            tasks,
            assetsCount,
            documentsCount,
            recentPresence,
            unreadNotificationsCount,
            recentAuditLogs
        ] = await Promise.all([
            CompanyModel ? CompanyModel.countDocuments() : 0,
            DepartmentModel ? DepartmentModel.countDocuments() : 0,
            UserModel ? UserModel.countDocuments() : 0,
            ProjectModel ? ProjectModel.find().lean() : [],
            TaskModel ? TaskModel.find().lean() : [],
            AssetModel ? AssetModel.countDocuments() : 0,
            DocumentModel ? DocumentModel.countDocuments() : 0,
            PresenceModel ? PresenceModel.find().sort({ createdAt: -1 }).limit(10).lean() : [],
            NotificationModel ? NotificationModel.countDocuments({ isRead: false }) : 0,
            AuditLogModel ? AuditLogModel.find().sort({ createdAt: -1 }).limit(10).lean() : []
        ]);

        const now = new Date();

        // Projects stats
        const overdueProjects = projects.filter((p) => {
            const deadline = p.deadline || p.dueDate || p.endDate;
            const isCompleted = ['completed', 'done', 'archived'].includes(
                String(p.status || '').toLowerCase()
            );
            return deadline && new Date(deadline) < now && !isCompleted;
        }).length;

        // Tasks breakdown by status & overdue check
        const tasksByStatus = tasks.reduce((acc, task) => {
            const status = task.status || 'unknown';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});

        const overdueTasks = tasks.filter((t) => {
            const deadline = t.deadline || t.dueDate;
            const isDone = ['completed', 'done'].includes(String(t.status || '').toLowerCase());
            return deadline && new Date(deadline) < now && !isDone;
        }).length;

        return res.status(200).json({
            success: true,
            message: 'Dashboard summary fetched successfully',
            data: {
                overview: {
                    companiesCount,
                    departmentsCount,
                    usersCount,
                    projectsCount: projects.length,
                    overdueProjects,
                    tasksCount: tasks.length,
                    overdueTasks,
                    assetsCount,
                    documentsCount,
                    unreadNotificationsCount
                },
                tasksByStatus,
                recentPresence,
                recentAuditLogs
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while building dashboard summary',
            error: error.message
        });
    }
};