import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['file', 'device', 'repository', 'system', 'other'],
        default: 'file'
    },
    urlOrIdentifier: {
        type: String,
        trim: true
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    departmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department'
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    },
    sensitivityLevel: {
        type: String,
        enum: ['low', 'medium', 'high', 'confidential'],
        default: 'low'
    }
}, {
    timestamps: true
});

const AssetModel = mongoose.models.Asset || mongoose.model('Asset', assetSchema);

export default AssetModel;