import PresenceEvent from '../../DB/models/presenceEvents.model.js';

// Controller to log a new presence event (Create)
export const logPresence = async (req, res) => {
    try {
        const { userId, eventType, confidenceScore, location } = req.body;

        const newEvent = await PresenceEvent.create({
            userId,
            eventType,
            confidenceScore,
            location
        });

        return res.status(201).json({
            success: true,
            message: 'Presence event logged successfully',
            data: newEvent
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while logging presence event',
            error: error.message
        });
    }
};

// Controller to get all presence events (Read)
export const getPresenceEvents = async (req, res) => {
    try {
        const events = await PresenceEvent.find().populate('userId');

        return res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching presence events',
            error: error.message
        });
    }
};

// Controller to update a presence event (Update)
export const updatePresence = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedEvent = await PresenceEvent.findByIdAndUpdate(id, updates, { new: true });

        if (!updatedEvent) {
            return res.status(404).json({
                success: false,
                message: 'Presence event not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Presence event updated successfully',
            data: updatedEvent
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the presence event',
            error: error.message
        });
    }
};

// Controller to delete a presence event (Delete)
export const deletePresence = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedEvent = await PresenceEvent.findByIdAndDelete(id);

        if (!deletedEvent) {
            return res.status(404).json({
                success: false,
                message: 'Presence event not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Presence event deleted successfully',
            data: deletedEvent
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the presence event',
            error: error.message
        });
    }
};