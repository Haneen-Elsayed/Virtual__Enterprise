 import TaskModel from '../../DB/models/tasks.model.js';
 
// Controller to create a new task
export const createTask = async (req, res) => {
    try {
        const { title, description, projectId, assignedTo, createdBy, dueDate, status } = req.body;

        const newTask = await TaskModel.create({
            title,
            description,
            projectId,
            assignedTo,
            createdBy,
            dueDate,
            status
        });

        return res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: newTask
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the task',
            error: error.message
        });
    }
};

// Controller to get all tasks
export const getTasks = async (req, res) => {
    
    try {
      
        const tasks = await TaskModel.find()
            .populate('projectId')
            .populate('assignedTo')
            .populate('createdBy');

        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching tasks',
            error: error.message
        });
    }
};

// Controller to update a task
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedTask = await TaskModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: updatedTask
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the task',
            error: error.message
        });
    }
};

// Controller to delete a task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await TaskModel.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Task deleted successfully',
            data: deletedTask
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the task',
            error: error.message
        });
    }
};