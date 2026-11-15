import express from 'express';
import { 
    logPresence, 
    getPresenceEvents, 
    updatePresence, 
    deletePresence 
} from './presence.controller.js';

const router = express.Router();

// Route to log a new presence event
router.post('/log', logPresence);

// Route to get all presence events
router.get('/', getPresenceEvents);

// Route to update a presence event by ID
router.put('/:id', updatePresence);

// Route to delete a presence event by ID
router.delete('/:id', deletePresence);

export default router;