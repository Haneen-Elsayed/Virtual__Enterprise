import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const getUserModel = () => mongoose.models.User;

const signToken = (userId, role) => {
    const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
    return jwt.sign({ id: userId, role }, secret, { expiresIn });
};

// POST /api/v1/auth/register
export const register = async (req, res) => {
    try {
        const UserModel = getUserModel();
        if (!UserModel) {
            return res.status(500).json({
                success: false,
                message: 'User model is not registered'
            });
        }

        const { name, fullName, email, password, role, departmentId, companyId } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        const existingUser = await UserModel.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await UserModel.create({
            name: name || fullName,
            fullName: fullName || name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: role || 'employee',
            departmentId,
            companyId
        });

        const token = signToken(newUser._id, newUser.role);
        const userObj = newUser.toObject();
        delete userObj.password;

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            data: userObj
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred during registration',
            error: error.message
        });
    }
};

// POST /api/v1/auth/login
export const login = async (req, res) => {
    try {
        const UserModel = getUserModel();
        if (!UserModel) {
            return res.status(500).json({
                success: false,
                message: 'User model is not registered'
            });
        }

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
        if (!user || !user.password) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        let isPasswordValid = false;
        if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
            isPasswordValid = await bcrypt.compare(password, user.password);
        } else {
            // Fallback for legacy plain-text test users, then upgrade to hashed
            isPasswordValid = password === user.password;
            if (isPasswordValid) {
                user.password = await bcrypt.hash(password, 10);
                await user.save();
            }
        }

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const token = signToken(user._id, user.role);
        const userObj = user.toObject();
        delete userObj.password;

        return res.status(200).json({
            success: true,
            message: 'Logged in successfully',
            token,
            data: userObj
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred during login',
            error: error.message
        });
    }
};

// GET /api/v1/auth/me
export const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: req.user
    });
};