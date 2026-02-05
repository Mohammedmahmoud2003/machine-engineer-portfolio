import React, { useState, useEffect } from 'react';
import * as engineerService from '../services/engineerService';
import EngineerProfile from './EngineerProfile';

const EngineerPortfolio = () => {
  const [engineer, setEngineer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load the single engineer profile on mount
  useEffect(() => {
    fetchEngineer();
  }, []);

  const fetchEngineer = async () => {
    try {
      setLoading(true);
      const response = await engineerService.getAllEngineers();
      
      if (response.data.data && response.data.data.length > 0) {
        setEngineer(response.data.data[0]);
      } else {
        setError('No engineer profile found');
      }
    } catch (err) {
      setError('Failed to load engineer profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center max-w-md">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-red-600 text-lg font-semibold">{error}</p>
          <button
            onClick={fetchEngineer}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!engineer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">No engineer profile found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      <EngineerPortfolioView engineer={engineer} onUpdate={setEngineer} />
    </div>
  );
};

// Main portfolio view component
const EngineerPortfolioView = ({ engineer, onUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(engineer);
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [newWorkPhoto, setNewWorkPhoto] = useState({
    title: '',
    description: '',
    photo_url: '',
    project_name: '',
    category: 'PROJECT',
  });
  const [activeTab, setActiveTab] = useState('profile');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const response = await engineerService.updateEngineer(engineer.id, formData);
      onUpdate(response.data.data);
      setEditing(false);
    } catch (err) {
      console.error('Failed to update profile');
    }
  };

  const handleAddWorkPhoto = async () => {
    if (!newWorkPhoto.title || !newWorkPhoto.photo_url) {
      alert('Please fill in title and photo URL');
      return;
    }

    try {
      const updatedPhotos = engineer.work_photos || [];
      updatedPhotos.push({
        id: Date.now().toString(),
        ...newWorkPhoto,
        date: new Date().toISOString().split('T')[0],
      });

      const updatedEngineer = {
        ...engineer,
        work_photos: updatedPhotos,
      };

      const response = await engineerService.updateEngineer(engineer.id, updatedEngineer);
      onUpdate(response.data.data);
      setNewWorkPhoto({
        title: '',
        description: '',
        photo_url: '',
        project_name: '',
        category: 'PROJECT',
      });
      setShowPhotoForm(false);
    } catch (err) {
      console.error('Failed to add work photo');
    }
  };

  const handleDeleteWorkPhoto = async (photoId) => {
    try {
      const updatedPhotos = engineer.work_photos.filter(photo => photo.id !== photoId);
      const updatedEngineer = {
        ...engineer,
        work_photos: updatedPhotos,
      };

      const response = await engineerService.updateEngineer(engineer.id, updatedEngineer);
      onUpdate(response.data.data);
    } catch (err) {
      console.error('Failed to delete photo');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-r from-blue-500 to-blue-600 overflow-hidden">
        {engineer.cover_image_url ? (
          <img
            src={engineer.cover_image_url}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 pb-12">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-lg -mt-24 relative z-10 p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              {engineer.profile_picture_url ? (
                <img
                  src={engineer.profile_picture_url}
                  alt={`${engineer.first_name} ${engineer.last_name}`}
                  className="w-48 h-48 rounded-full object-cover border-4 border-blue-300 shadow-lg"
                />
              ) : (
                <div className="w-48 h-48 rounded-full bg-gray-300 flex items-center justify-center border-4 border-blue-300 shadow-lg">
                  <span className="text-gray-500 text-center">No Photo</span>
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              {!editing ? (
                <>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {engineer.first_name} {engineer.last_name}
                  </h1>
                  <p className="text-2xl text-blue-600 font-semibold mb-1">{engineer.designation}</p>
                  <p className="text-lg text-gray-600 mb-4">{engineer.department}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <p className="text-gray-500">Email</p>
                      <p className="font-semibold text-gray-800">{engineer.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Phone</p>
                      <p className="font-semibold text-gray-800">{engineer.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Experience</p>
                      <p className="font-semibold text-gray-800">{engineer.years_of_experience} years</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Status</p>
                      <span className="inline-block px-3 py-1 rounded-full text-white text-sm font-semibold bg-green-500">
                        {engineer.status}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setEditing(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
                  >
                    ✏️ Edit Profile
                  </button>
                </>
              ) : (
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <input
                        type="text"
                        name="department"
                        value={formData.department || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                      <input
                        type="text"
                        name="specialization"
                        value={formData.specialization || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                      <input
                        type="number"
                        name="years_of_experience"
                        value={formData.years_of_experience || 0}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status || 'ACTIVE'}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    >
                      <option>ACTIVE</option>
                      <option>INACTIVE</option>
                      <option>ON_LEAVE</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      type="button"
                      onClick={handleSave}
                      className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded"
                    >
                      ✓ Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setFormData(engineer);
                      }}
                      className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded"
                    >
                      ✕ Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-lg">
          <div className="flex flex-wrap border-b">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-8 py-4 font-semibold transition-colors ${
                activeTab === 'profile'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Overview
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-8 py-4 font-semibold transition-colors ${
                activeTab === 'gallery'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🖼️ Work Gallery
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`px-8 py-4 font-semibold transition-colors ${
                activeTab === 'details'
                  ? 'border-b-4 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ℹ️ Details
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Overview Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">About</h2>
                  {editing ? (
                    <textarea
                      name="bio"
                      value={formData.bio || ''}
                      onChange={handleInputChange}
                      placeholder="Write about yourself..."
                      className="w-full px-4 py-2 border border-gray-300 rounded"
                      rows="4"
                    />
                  ) : (
                    <p className="text-gray-700 leading-relaxed text-lg">{engineer.bio || 'No bio provided'}</p>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Technical Skills</h2>
                  {!editing ? (
                    <div className="flex flex-wrap gap-2">
                      {engineer.technical_skills && engineer.technical_skills.length > 0 ? (
                        engineer.technical_skills.map((skill, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-500">No skills listed</p>
                      )}
                    </div>
                  ) : (
                    <textarea
                      name="technical_skills"
                      value={(formData.technical_skills || []).join(', ')}
                      onChange={(e) => setFormData({
                        ...formData,
                        technical_skills: e.target.value.split(',').map(s => s.trim())
                      })}
                      placeholder="Enter skills separated by comma"
                      className="w-full px-4 py-2 border border-gray-300 rounded"
                      rows="3"
                    />
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Specialization</h2>
                  {editing ? (
                    <input
                      type="text"
                      name="specialization"
                      value={formData.specialization || ''}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded"
                    />
                  ) : (
                    <p className="text-lg text-gray-700 bg-blue-50 p-4 rounded-lg">
                      {engineer.specialization}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Work Gallery</h2>
                  <button
                    onClick={() => setShowPhotoForm(!showPhotoForm)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold"
                  >
                    {showPhotoForm ? '✕ Cancel' : '+ Add Photo'}
                  </button>
                </div>

                {showPhotoForm && (
                  <div className="border-2 border-green-300 rounded-lg p-6 bg-green-50">
                    <h3 className="text-xl font-bold mb-4">Add Work Photo</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Photo Title"
                        value={newWorkPhoto.title}
                        onChange={(e) => setNewWorkPhoto({...newWorkPhoto, title: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded"
                      />
                      <textarea
                        placeholder="Description"
                        value={newWorkPhoto.description}
                        onChange={(e) => setNewWorkPhoto({...newWorkPhoto, description: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded"
                        rows="2"
                      />
                      <input
                        type="text"
                        placeholder="Photo URL"
                        value={newWorkPhoto.photo_url}
                        onChange={(e) => setNewWorkPhoto({...newWorkPhoto, photo_url: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded"
                      />
                      <input
                        type="text"
                        placeholder="Project Name"
                        value={newWorkPhoto.project_name}
                        onChange={(e) => setNewWorkPhoto({...newWorkPhoto, project_name: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded"
                      />
                      <select
                        value={newWorkPhoto.category}
                        onChange={(e) => setNewWorkPhoto({...newWorkPhoto, category: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded"
                      >
                        <option>PROJECT</option>
                        <option>MAINTENANCE</option>
                        <option>INSTALLATION</option>
                        <option>REPAIR</option>
                        <option>OTHER</option>
                      </select>
                      <button
                        onClick={handleAddWorkPhoto}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                      >
                        + Add Photo
                      </button>
                    </div>
                  </div>
                )}

                {engineer.work_photos && engineer.work_photos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {engineer.work_photos.map((photo) => (
                      <div key={photo.id} className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                        <img
                          src={photo.photo_url}
                          alt={photo.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                          <h4 className="font-bold text-lg mb-1">{photo.title}</h4>
                          <p className="text-gray-600 text-sm mb-2">{photo.description}</p>
                          <p className="text-xs text-gray-500 mb-2">
                            📂 {photo.project_name} | 🏷️ {photo.category}
                          </p>
                          <p className="text-xs text-gray-500 mb-3">📅 {photo.date}</p>
                          <button
                            onClick={() => handleDeleteWorkPhoto(photo.id)}
                            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500 text-lg">No work photos yet</p>
                  </div>
                )}
              </div>
            )}

            {/* Details Tab */}
            {activeTab === 'details' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Education</h2>
                  {engineer.education && engineer.education.length > 0 ? (
                    <div className="space-y-4">
                      {engineer.education.map((edu, idx) => (
                        <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 p-4 rounded">
                          <p className="font-bold text-lg">{edu.degree} in {edu.field_of_study}</p>
                          <p className="text-gray-600">{edu.institution}</p>
                          <p className="text-sm text-gray-500">Graduated: {edu.graduation_year}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No education information</p>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Certifications</h2>
                  {engineer.certifications && engineer.certifications.length > 0 ? (
                    <div className="space-y-4">
                      {engineer.certifications.map((cert, idx) => (
                        <div key={idx} className="border-l-4 border-green-500 pl-4 py-2 bg-green-50 p-4 rounded">
                          <p className="font-bold text-lg">{cert.certification_name}</p>
                          <p className="text-gray-600">{cert.issuing_organization}</p>
                          <p className="text-sm text-gray-500">Issued: {cert.issue_date}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No certifications listed</p>
                  )}
                </div>

                {engineer.languages && engineer.languages.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Languages</h2>
                    <div className="flex flex-wrap gap-2">
                      {engineer.languages.map((lang, idx) => (
                        <span key={idx} className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-semibold">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineerPortfolio;
