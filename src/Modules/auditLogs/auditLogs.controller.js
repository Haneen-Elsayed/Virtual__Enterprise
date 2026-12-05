import AuditLogModel from '../../DB/models/auditlogs.model.js';

// Create a new audit log entry
export const createAuditLog = async (req, res) => {
    try {
        const { actorId, userId, action, entity, targetType, targetId, details, severity, ipAddress } = req.body;

        const newLog = await AuditLogModel.create({
            actorId: actorId || userId,
            userId: userId || actorId,
            action,
            entity: entity || targetType,
            targetType: targetType || entity,
            targetId,
            details,
            severity,
            ipAddress
        });

        return res.status(201).json({
            success: true,
            message: 'Audit log created successfully',
            data: newLog
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the audit log',
            error: error.message
        });
    }
};

// Get all audit logs (with optional filters)
export const getAuditLogs = async (req, res) => {
    try {
        const filter = {};
        if (req.query.action) filter.action = req.query.action;
        if (req.query.severity) filter.severity = req.query.severity;

        const logs = await AuditLogModel.find(filter).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching audit logs',
            error: error.message
        });
    }
};

// Get a single audit log by ID
export const getAuditLogById = async (req, res) => {
    try {
        const { id } = req.params;
        const log = await AuditLogModel.findById(id);

        if (!log) {
            return res.status(404).json({
                success: false,
                message: 'Audit log not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: log
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching the audit log',
            error: error.message
        });
    }
};

// Update an audit log by ID
export const updateAuditLog = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedLog = await AuditLogModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedLog) {
            return res.status(404).json({
                success: false,
                message: 'Audit log not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Audit log updated successfully',
            data: updatedLog
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the audit log',
            error: error.message
        });
    }
};

// Delete an audit log by ID
export const deleteAuditLog = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedLog = await AuditLogModel.findByIdAndDelete(id);

        if (!deletedLog) {
            return res.status(404).json({
                success: false,
                message: 'Audit log not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Audit log deleted successfully',
            data: deletedLog
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the audit log',
            error: error.message
        });
    }
};