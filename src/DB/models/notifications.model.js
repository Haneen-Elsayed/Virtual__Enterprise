import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
    recipientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        enum: [
            'TASK_OVERDUE',
            'PROLONGED_ABSENCE',
            'PROJECT_UPDATE',
            'SECURITY_ALERT',
            'SYSTEM_INFO'
        ],
        default: 'SYSTEM_INFO'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    isRead: {
        type: Boolean,
        default: false
    },
    readAt: {
        type: Date
    },
    relatedId: {
        type: mongoose.Schema.Types.ObjectId
    },
    relatedModel: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

const NotificationModel = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);

export default NotificationModel;