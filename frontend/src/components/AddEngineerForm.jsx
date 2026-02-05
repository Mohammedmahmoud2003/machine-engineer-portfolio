import React, { useState, useEffect } from 'react';
import { createEngineer } from '../services/engineerService';

const AddEngineerForm = ({ onAdd, onClose }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    specialization: '',
    years_of_experience: 0,
    profile_picture_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'years_of_experience' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await createEngineer(formData);
      onAdd(response.data.data);
      onClose();
    } catch (err) {
      setError('Failed to create engineer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="bg-green-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add New Engineer</h2>
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white"
          >
            Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="text-red-600 text-sm bg-red-100 p-3 rounded">{error}</div>}

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={formData.first_name}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={formData.last_name}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded"
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="text"
            name="profile_picture_url"
            placeholder="Profile Picture URL"
            value={formData.profile_picture_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="text"
            name="designation"
            placeholder="Designation (e.g., Senior Engineer)"
            value={formData.designation}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <input
            type="number"
            name="years_of_experience"
            placeholder="Years of Experience"
            value={formData.years_of_experience}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
          >
            {loading ? 'Creating...' : 'Create Engineer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEngineerForm;
