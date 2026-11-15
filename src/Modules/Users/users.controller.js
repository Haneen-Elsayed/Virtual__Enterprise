import UserModel from '../../DB/models/user.model.js';

// Controller to create a new user (Create)
export const createUser = async (req, res) => {
    try {
        const { name, email, password, role, department_id } = req.body;

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }

        const newUser = await UserModel.create({
            name,
            email,
            password,
            role,
            department_id
        });

        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: newUser
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the user',
            error: error.message
        });
    }
};

// Controller to get all users (Read)
export const getUsers = async (req, res) => {
    try {
        const users = await UserModel.find().populate('department_id');

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching users',
            error: error.message
        });
    }
};

// Controller to update a user (Update)
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params; 
        const updates = req.body;

        const updatedUser = await UserModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the user',
            error: error.message
        });
    }
};

// Controller to delete a user (Delete)
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params; 

        const deletedUser = await UserModel.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: deletedUser
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the user',
            error: error.message
        });
    }
};