import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    description: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

const DepartmentModel = mongoose.models.Department || mongoose.model('Department', departmentSchema);

export default DepartmentModel; 