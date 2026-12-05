import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const getUserModel = () => mongoose.models.User;

// 1. Verify JWT & attach authenticated user to req.user
export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: Missing or invalid token'
            });
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'dev_secret_change_me';

        const decoded = jwt.verify(token, secret);
        const UserModel = getUserModel();

        if (!UserModel) {
            return res.status(500).json({
                success: false,
                message: 'User model is not registered'
            });
        }

        const user = await UserModel.findById(decoded.id || decoded._id).select('-password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: User no longer exists'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: Invalid or expired token',
            error: error.message
        });
    }
};

// 2. Role-Based Access Control (RBAC)
export const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: User not authenticated'
            });
        }

        const userRole = String(req.user.role || '').toLowerCase();
        const normalizedRoles = allowedRoles.map((r) => String(r).toLowerCase());

        if (!normalizedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: 'Forbidden: You do not have permission to perform this action'
            });
        }

        next();
    };
};