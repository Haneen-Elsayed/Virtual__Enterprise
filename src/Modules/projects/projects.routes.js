import express from 'express';
import { 
    createProject, 
    getProjects, 
    updateProject, 
    deleteProject 
} from './projects.controller.js';

const router = express.Router();

// Route to create a new project (Create)
router.post('/', createProject);

// Route to get all projects (Read)
router.get('/', getProjects);

// Route to update a project by ID (Update)
router.put('/:id', updateProject);

// Route to delete a project by ID (Delete)
router.delete('/:id', deleteProject);

export default router;