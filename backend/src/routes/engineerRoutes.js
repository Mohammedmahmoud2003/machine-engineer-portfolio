import express from 'express';
import * as engineerController from '../controllers/engineerController.js';

const router = express.Router();

// Create a new engineer
router.post('/', engineerController.createEngineer);

// Get all engineers (with pagination)
router.get('/', engineerController.getAllEngineers);

// Search engineers
router.get('/search', engineerController.searchEngineers);

// Get engineer by ID
router.get('/:id', engineerController.getEngineer);

// Update engineer
router.put('/:id', engineerController.updateEngineer);

// Delete engineer
router.delete('/:id', engineerController.deleteEngineer);

export default router;
