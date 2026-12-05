import AssetModel from '../../DB/models/assets.model.js';

// Create a new asset
export const createAsset = async (req, res) => {
    try {
        const { name, type, urlOrIdentifier, ownerId, departmentId, projectId, sensitivityLevel } = req.body;

        const newAsset = await AssetModel.create({
            name,
            type,
            urlOrIdentifier,
            ownerId,
            departmentId,
            projectId,
            sensitivityLevel
        });

        return res.status(201).json({
            success: true,
            message: 'Asset created successfully',
            data: newAsset
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the asset',
            error: error.message
        });
    }
};

// Get all assets
export const getAssets = async (req, res) => {
    try {
        const assets = await AssetModel.find()
            .populate('ownerId')
            .populate('departmentId')
            .populate('projectId');

        return res.status(200).json({
            success: true,
            count: assets.length,
            data: assets
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching assets',
            error: error.message
        });
    }
};

// Update an asset by ID
export const updateAsset = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedAsset = await AssetModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedAsset) {
            return res.status(404).json({
                success: false,
                message: 'Asset not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Asset updated successfully',
            data: updatedAsset
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the asset',
            error: error.message
        });
    }
};

// Delete an asset by ID
export const deleteAsset = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedAsset = await AssetModel.findByIdAndDelete(id);

        if (!deletedAsset) {
            return res.status(404).json({
                success: false,
                message: 'Asset not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Asset deleted successfully',
            data: deletedAsset
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the asset',
            error: error.message
        });
    }
};