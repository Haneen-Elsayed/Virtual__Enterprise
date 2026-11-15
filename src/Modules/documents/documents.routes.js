import express from 'express';
import { 
    createDocument, 
    getDocuments, 
    updateDocument, 
    deleteDocument 
} from './documents.controller.js';

const router = express.Router();

// Route to create a new document (Create)
router.post('/', createDocument);

// Route to get all documents (Read)
router.get('/', getDocuments);

// Route to update a document by ID (Update)
router.put('/:id', updateDocument);

// Route to delete a document by ID (Delete)
router.delete('/:id', deleteDocument);

export default router;