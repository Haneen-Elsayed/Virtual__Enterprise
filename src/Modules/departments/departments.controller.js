import DepartmentModel from '../../DB/models/departments.model.js';

// Controller to create a new department
export const createDepartment = async (req, res) => {
    try {
        const { name, companyId, description } = req.body;

        const newDepartment = await DepartmentModel.create({
            name,
            companyId,
            description
        });

        return res.status(201).json({
            success: true,
            message: 'Department created successfully',
            data: newDepartment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the department',
            error: error.message
        });
    }
};

// Controller to get all departments
export const getDepartments = async (req, res) => {
    try {
        
        const departments = await DepartmentModel.find().populate('companyId');

        return res.status(200).json({
            success: true,
            count: departments.length,
            data: departments
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching departments',
            error: error.message
        });
    }
};

// Controller to update a department
export const updateDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedDepartment = await DepartmentModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedDepartment) {
            return res.status(404).json({
                success: false,
                message: 'Department not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Department updated successfully',
            data: updatedDepartment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the department',
            error: error.message
        });
    }
};

// Controller to delete a department
export const deleteDepartment = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedDepartment = await DepartmentModel.findByIdAndDelete(id);

        if (!deletedDepartment) {
            return res.status(404).json({
                success: false,
                message: 'Department not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Department deleted successfully',
            data: deletedDepartment
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the department',
            error: error.message
        });
    }
};