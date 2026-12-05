import CompanyModel from '../../DB/models/company.model.js';

// Create a new company
export const createCompany = async (req, res) => {
    try {
        const { name, industry, description, ownerId, isActive } = req.body;

        const newCompany = await CompanyModel.create({
            name,
            industry,
            description,
            ownerId,
            isActive
        });

        return res.status(201).json({
            success: true,
            message: 'Company created successfully',
            data: newCompany
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the company',
            error: error.message
        });
    }
};

// Get all companies
export const getCompanies = async (req, res) => {
    try {
        const companies = await CompanyModel.find().populate('ownerId');

        return res.status(200).json({
            success: true,
            count: companies.length,
            data: companies
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching companies',
            error: error.message
        });
    }
};

// Update a company by ID
export const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedCompany = await CompanyModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedCompany) {
            return res.status(404).json({
                success: false,
                message: 'Company not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Company updated successfully',
            data: updatedCompany
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the company',
            error: error.message
        });
    }
};

// Delete a company by ID
export const deleteCompany = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedCompany = await CompanyModel.findByIdAndDelete(id);

        if (!deletedCompany) {
            return res.status(404).json({
                success: false,
                message: 'Company not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Company deleted successfully',
            data: deletedCompany
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the company',
            error: error.message
        });
    }
};