import express from 'express';
import { 
    createDepartment, 
    getDepartments, 
    updateDepartment, 
    deleteDepartment 
} from './departments.controller.js';

const router = express.Router();

// Route to create a new department (Create)
router.post('/', createDepartment);

// Route to get all departments (Read)
router.get('/', getDepartments);

// Route to update a department by ID (Update)
router.put('/:id', updateDepartment);

// Route to delete a department by ID (Delete)
router.delete('/:id', deleteDepartment);

export default router;