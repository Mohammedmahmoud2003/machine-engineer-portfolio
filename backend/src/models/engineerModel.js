import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const DATA_FILE = path.resolve('./data/engineers.json');

// Initialize data file if it doesn't exist
const initializeDataFile = async () => {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify([]), 'utf-8');
  }
};

// Read all engineers from file
const readEngineers = async () => {
  try {
    await initializeDataFile();
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading engineers:', error);
    return [];
  }
};

// Write engineers to file
const writeEngineers = async (engineers) => {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(engineers, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing engineers:', error);
    throw error;
  }
};

// Create a new engineer
export const createEngineer = async (engineerData) => {
  const engineers = await readEngineers();
  const newEngineer = {
    id: uuidv4(),
    ...engineerData,
    education: engineerData.education || [],
    certifications: engineerData.certifications || [],
    technical_skills: engineerData.technical_skills || [],
    soft_skills: engineerData.soft_skills || [],
    languages: engineerData.languages || [],
    status: engineerData.status || 'ACTIVE',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  engineers.push(newEngineer);
  await writeEngineers(engineers);
  return newEngineer;
};

// Get engineer by ID
export const getEngineerById = async (id) => {
  const engineers = await readEngineers();
  return engineers.find(eng => eng.id === id);
};

// Get all engineers
export const getAllEngineers = async () => {
  return await readEngineers();
};

// Update engineer by ID
export const updateEngineer = async (id, updateData) => {
  const engineers = await readEngineers();
  const index = engineers.findIndex(eng => eng.id === id);
  
  if (index === -1) return null;
  
  engineers[index] = {
    ...engineers[index],
    ...updateData,
    updated_at: new Date().toISOString(),
  };
  
  await writeEngineers(engineers);
  return engineers[index];
};

// Delete engineer by ID
export const deleteEngineer = async (id) => {
  const engineers = await readEngineers();
  const filteredEngineers = engineers.filter(eng => eng.id !== id);
  
  if (filteredEngineers.length === engineers.length) return false;
  
  await writeEngineers(filteredEngineers);
  return true;
};

// Search engineers
export const searchEngineers = async (criteria) => {
  const engineers = await readEngineers();
  
  return engineers.filter(eng => {
    if (criteria.query) {
      const query = criteria.query.toLowerCase();
      const matchesQuery = 
        eng.first_name?.toLowerCase().includes(query) ||
        eng.last_name?.toLowerCase().includes(query) ||
        eng.email?.toLowerCase().includes(query) ||
        eng.technical_skills?.some(skill => skill.toLowerCase().includes(query));
      if (!matchesQuery) return false;
    }
    
    if (criteria.department && eng.department !== criteria.department) return false;
    if (criteria.specialization && eng.specialization !== criteria.specialization) return false;
    if (criteria.status && eng.status !== criteria.status) return false;
    if (criteria.min_experience && eng.years_of_experience < criteria.min_experience) return false;
    if (criteria.max_experience && eng.years_of_experience > criteria.max_experience) return false;
    
    return true;
  });
};
