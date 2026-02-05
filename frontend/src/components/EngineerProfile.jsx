import React, { useState, useEffect } from 'react';
import { getEngineer, updateEngineer } from '../services/engineerService';

const EngineerProfile = ({ engineerId, onClose }) => {
  const [engineer, setEngineer] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [newWorkPhoto, setNewWorkPhoto] = useState({
    title: '',
    description: '',
    photo_url: '',
    project_name: '',
    category: 'PROJECT',
  });
  const [activeTab, setActiveTab] = useState('profile'); // profile, photos, info

  useEffect(() => {
    fetchEngineer();
  }, [engineerId]);

  const fetchEngineer = async () => {
    try {
      setLoading(true);
      const response = await getEngineer(engineerId);
      setEngineer(response.data.data);
      setFormData(response.data.data);
    } catch (err) {
      setError('Failed to load engineer profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      await updateEngineer(engineerId, formData);
      setEngineer(formData);
      setEditing(false);
    } catch (err) {
      setError('Failed to update engineer');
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

      await updateEngineer(engineerId, updatedEngineer);
      setEngineer(updatedEngineer);
      setNewWorkPhoto({
        title: '',
        description: '',
        photo_url: '',
        project_name: '',
        category: 'PROJECT',
      });
      setShowPhotoForm(false);
    } catch (err) {
      setError('Failed to add work photo');
    }
  };

  const handleDeleteWorkPhoto = async (photoId) => {
    try {
      const updatedPhotos = engineer.work_photos.filter(photo => photo.id !== photoId);
      const updatedEngineer = {
        ...engineer,
        work_photos: updatedPhotos,
      };

      await updateEngineer(engineerId, updatedEngineer);
      setEngineer(updatedEngineer);
    } catch (err) {
      setError('Failed to delete photo');
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-600 text-center py-8">{error}</div>;
  if (!engineer) return <div className="text-center py-8">Engineer not found</div>;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Cover Image */}
        <div className="relative h-48 bg-gradient-to-r from-blue-500 to-blue-600">
          {engineer.cover_image_url && (
            <img
              src={engineer.cover_image_url}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white font-bold"
          >
            Close
          </button>
        </div>

        {/* Profile Section */}
        <div className="relative px-6 pb-6">
          {/* Profile Picture */}
          <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-24 mb-6">
            <div className="relative">
              {engineer.profile_picture_url ? (
                <img
                  src={engineer.profile_picture_url}
                  alt={`${engineer.first_name} ${engineer.last_name}`}
                  className="w-48 h-48 rounded-full object-cover border-8 border-white shadow-lg"
                />
              ) : (
                <div className="w-48 h-48 rounded-full bg-gray-300 flex items-center justify-center border-8 border-white shadow-lg">
                  <span className="text-gray-500 text-center">No Photo</span>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h2 className="text-4xl font-bold text-gray-900">
                {engineer.first_name} {engineer.last_name}
              </h2>
              <p className="text-xl text-blue-600 font-semibold">{engineer.designation}</p>
              <p className="text-gray-600">{engineer.department}</p>
              <p className="text-gray-600">📧 {engineer.email}</p>
              <p className="text-gray-600">📱 {engineer.phone}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-4 mb-6 border-b">
            <button
              onClick={() => setActiveTab('profile')}
              className={`pb-3 px-4 font-semibold transition-colors ${
                activeTab === 'profile'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Profile
            </button>
            <button
              onClick={() => setActiveTab('photos')}
              className={`pb-3 px-4 font-semibold transition-colors ${
                activeTab === 'photos'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🖼️ Work Gallery
            </button>
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-3 px-4 font-semibold transition-colors ${
                activeTab === 'info'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ℹ️ Details
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Professional Information */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Professional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Department</label>
                    {editing ? (
                      <input
                        type="text"
                        name="department"
                        value={formData.department || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
                      />
                    ) : (
                      <p className="text-lg">{engineer.department}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Designation</label>
                    {editing ? (
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
                      />
                    ) : (
                      <p className="text-lg">{engineer.designation}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Specialization</label>
                    {editing ? (
                      <input
                        type="text"
                        name="specialization"
                        value={formData.specialization || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
                      />
                    ) : (
                      <p className="text-lg">{engineer.specialization}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Years of Experience</label>
                    {editing ? (
                      <input
                        type="number"
                        name="years_of_experience"
                        value={formData.years_of_experience || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
                      />
                    ) : (
                      <p className="text-lg">{engineer.years_of_experience} years</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    {editing ? (
                      <select
                        name="status"
                        value={formData.status || 'ACTIVE'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
                      >
                        <option>ACTIVE</option>
                        <option>INACTIVE</option>
                        <option>ON_LEAVE</option>
                      </select>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
                        engineer.status === 'ACTIVE'
                          ? 'bg-green-500'
                          : engineer.status === 'INACTIVE'
                          ? 'bg-red-500'
                          : 'bg-yellow-500'
                      }`}>
                        {engineer.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="text-xl font-bold mb-4">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {engineer.technical_skills && engineer.technical_skills.length > 0 ? (
                    engineer.technical_skills.map((skill, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">No technical skills listed</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t">
                {editing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                    >
                      ✓ Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setEditing(false);
                        setFormData(engineer);
                      }}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                    >
                      ✕ Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    ✏️ Edit Profile
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Work Gallery</h3>
                <button
                  onClick={() => setShowPhotoForm(!showPhotoForm)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold"
                >
                  {showPhotoForm ? '✕ Cancel' : '+ Add Work Photo'}
                </button>
              </div>

              {/* Add Photo Form */}
              {showPhotoForm && (
                <div className="border-2 border-green-300 rounded-lg p-4 bg-green-50">
                  <h4 className="font-bold mb-4">Add New Work Photo</h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Photo Title"
                      value={newWorkPhoto.title}
                      onChange={(e) => setNewWorkPhoto({...newWorkPhoto, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    />
                    <textarea
                      placeholder="Description"
                      value={newWorkPhoto.description}
                      onChange={(e) => setNewWorkPhoto({...newWorkPhoto, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      rows="2"
                    />
                    <input
                      type="text"
                      placeholder="Photo URL"
                      value={newWorkPhoto.photo_url}
                      onChange={(e) => setNewWorkPhoto({...newWorkPhoto, photo_url: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    />
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={newWorkPhoto.project_name}
                      onChange={(e) => setNewWorkPhoto({...newWorkPhoto, project_name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    />
                    <select
                      value={newWorkPhoto.category}
                      onChange={(e) => setNewWorkPhoto({...newWorkPhoto, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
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

              {/* Photos Gallery */}
              {engineer.work_photos && engineer.work_photos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                  <p className="text-gray-500">No work photos yet. Add one to get started!</p>
                </div>
              )}
            </div>
          )}

          {/* Details Tab */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Education */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Education</h3>
                {engineer.education && engineer.education.length > 0 ? (
                  <div className="space-y-3">
                    {engineer.education.map((edu, idx) => (
                      <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                        <p className="font-bold">{edu.degree} in {edu.field_of_study}</p>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500">Graduated: {edu.graduation_year}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No education information</p>
                )}
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Certifications</h3>
                {engineer.certifications && engineer.certifications.length > 0 ? (
                  <div className="space-y-3">
                    {engineer.certifications.map((cert, idx) => (
                      <div key={idx} className="border-l-4 border-green-500 pl-4 py-2">
                        <p className="font-bold">{cert.certification_name}</p>
                        <p className="text-gray-600">{cert.issuing_organization}</p>
                        <p className="text-sm text-gray-500">Issued: {cert.issue_date}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No certifications listed</p>
                )}
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Languages</h3>
                {engineer.languages && engineer.languages.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {engineer.languages.map((lang, idx) => (
                      <span key={idx} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                        {lang}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No languages listed</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EngineerProfile;
