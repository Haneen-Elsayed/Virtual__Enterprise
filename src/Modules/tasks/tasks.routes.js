import express from 'express';
import { 
    createTask, 
    getTasks, 
    updateTask, 
    deleteTask 
} from './tasks.controller.js';

const router = express.Router();

// Route to create a new task (Create)
router.post('/', createTask);

// Route to get all tasks (Read)
router.get('/', getTasks);

// Route to update a task by ID (Update)
router.put('/:id', updateTask);

// Route to delete a task by ID (Delete)
router.delete('/:id', deleteTask);

export default router;