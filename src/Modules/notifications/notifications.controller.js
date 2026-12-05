import NotificationModel from '../../DB/models/notifications.model.js';

// Create a new notification
export const createNotification = async (req, res) => {
    try {
        const {
            recipientId,
            title,
            message,
            type,
            priority,
            isRead,
            relatedId,
            relatedModel
        } = req.body;

        const newNotification = await NotificationModel.create({
            recipientId,
            title,
            message,
            type,
            priority,
            isRead,
            relatedId,
            relatedModel
        });

        return res.status(201).json({
            success: true,
            message: 'Notification created successfully',
            data: newNotification
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the notification',
            error: error.message
        });
    }
};

// Get all notifications (with optional filters like recipientId, isRead, type, priority)
export const getNotifications = async (req, res) => {
    try {
        const filter = {};
        if (req.query.recipientId) filter.recipientId = req.query.recipientId;
        if (req.query.type) filter.type = req.query.type;
        if (req.query.priority) filter.priority = req.query.priority;
        if (req.query.isRead !== undefined) filter.isRead = req.query.isRead === 'true';

        const notifications = await NotificationModel.find(filter)
            .populate('recipientId')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching notifications',
            error: error.message
        });
    }
};

// Get a single notification by ID
export const getNotificationById = async (req, res) => {
    try {
        const { id } = req.params;
        const notification = await NotificationModel.findById(id).populate('recipientId');

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: notification
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching the notification',
            error: error.message
        });
    }
};

// Update a notification by ID (and set readAt automatically if marked as read)
export const updateNotification = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = { ...req.body };

        if (updates.isRead === true && !updates.readAt) {
            updates.readAt = new Date();
        }

        const updatedNotification = await NotificationModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedNotification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification updated successfully',
            data: updatedNotification
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the notification',
            error: error.message
        });
    }
};

// Delete a notification by ID
export const deleteNotification = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedNotification = await NotificationModel.findByIdAndDelete(id);

        if (!deletedNotification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification deleted successfully',
            data: deletedNotification
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the notification',
            error: error.message
        });
    }
};