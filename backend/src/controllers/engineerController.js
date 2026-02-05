import * as engineerModel from '../models/engineerModel.js';

// Create a new engineer
export const createEngineer = async (req, res) => {
  try {
    const engineer = await engineerModel.createEngineer(req.body);
    res.status(201).json({ success: true, data: engineer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get engineer by ID
export const getEngineer = async (req, res) => {
  try {
    const engineer = await engineerModel.getEngineerById(req.params.id);
    if (!engineer) {
      return res.status(404).json({ success: false, error: 'Engineer not found' });
    }
    res.json({ success: true, data: engineer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all engineers
export const getAllEngineers = async (req, res) => {
  try {
    const engineers = await engineerModel.getAllEngineers();
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    const paginatedEngineers = engineers.slice(startIndex, endIndex);
    
    res.json({
      success: true,
      data: paginatedEngineers,
      totalCount: engineers.length,
      page,
      pageSize,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update engineer
export const updateEngineer = async (req, res) => {
  try {
    const engineer = await engineerModel.updateEngineer(req.params.id, req.body);
    if (!engineer) {
      return res.status(404).json({ success: false, error: 'Engineer not found' });
    }
    res.json({ success: true, data: engineer });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete engineer
export const deleteEngineer = async (req, res) => {
  try {
    const deleted = await engineerModel.deleteEngineer(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Engineer not found' });
    }
    res.json({ success: true, message: 'Engineer deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Search engineers
export const searchEngineers = async (req, res) => {
  try {
    const criteria = {
      query: req.query.q,
      department: req.query.department,
      specialization: req.query.specialization,
      status: req.query.status,
      min_experience: req.query.minExp ? parseInt(req.query.minExp) : null,
      max_experience: req.query.maxExp ? parseInt(req.query.maxExp) : null,
    };
    
    const engineers = await engineerModel.searchEngineers(criteria);
    res.json({ success: true, data: engineers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
