import ProjectModel from '../../DB/models/projects.model.js';

// Controller to create a new project
export const createProject = async (req, res) => {
    try {
        const { name, description, companyId, departmentId, createdBy } = req.body;

        const newProject = await ProjectModel.create({
            name,
            description,
            companyId,
            departmentId,
            createdBy
        });

        return res.status(201).json({
            success: true,
            message: 'Project created successfully',
            data: newProject
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the project',
            error: error.message
        });
    }
};

// Controller to get all projects
export const getProjects = async (req, res) => {
    try {
        
        const projects = await ProjectModel.find()
            .populate('companyId')
            .populate('departmentId')
            .populate('createdBy');

        return res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching projects',
            error: error.message
        });
    }
};

// Controller to update a project
export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedProject = await ProjectModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedProject) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Project updated successfully',
            data: updatedProject
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the project',
            error: error.message
        });
    }
};

// Controller to delete a project
export const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProject = await ProjectModel.findByIdAndDelete(id);

        if (!deletedProject) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Project deleted successfully',
            data: deletedProject
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the project',
            error: error.message
        });
    }
};