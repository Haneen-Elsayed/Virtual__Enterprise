import DocumentModel from '../../DB/models/documents.model.js';

// Controller to create a new document
export const createDocument = async (req, res) => {
    try {
        const { title, fileUrl, uploadedBy, departmentId, accessLevel } = req.body;

        const newDocument = await DocumentModel.create({
            title,
            fileUrl,
            uploadedBy,
            departmentId,
            accessLevel
        });

        return res.status(201).json({
            success: true,
            message: 'Document uploaded successfully',
            data: newDocument
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while uploading the document',
            error: error.message
        });
    }
};

// Controller to get all documents
export const getDocuments = async (req, res) => {
    try {
    
        const documents = await DocumentModel.find()
            .populate('uploadedBy')
            .populate('departmentId');

        return res.status(200).json({
            success: true,
            count: documents.length,
            data: documents
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching documents',
            error: error.message
        });
    }
};

// Controller to update a document
export const updateDocument = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedDocument = await DocumentModel.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedDocument) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Document updated successfully',
            data: updatedDocument
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the document',
            error: error.message
        });
    }
};

// Controller to delete a document
export const deleteDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedDocument = await DocumentModel.findByIdAndDelete(id);

        if (!deletedDocument) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Document deleted successfully',
            data: deletedDocument
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the document',
            error: error.message
        });
    }
}; 