import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { foundPetsAPI } from '../services/api';

const ReportFound = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: '',
    breed: '',
    description: '',
    foundLocation: '',
    foundDate: '',
    contactInfo: '',
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // handle normal text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // handle file input / drag-drop
  const handleFileChange = (file) => {
    if (file && file.type.startsWith("image/")) {
      setFile(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setError("Please upload a valid image file.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    handleFileChange(droppedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      if (file) {
        data.append('image', file);
      }

      const response = await foundPetsAPI.report(data);
      if (response.success) {
        alert('Found pet report submitted successfully! It will be visible after approval.');
        navigate('/lost-and-found');
      } else {
        setError(response.message || 'Failed to submit report.');
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      setError('Failed to submit report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Report a Found Pet</h1>
          <p className="text-gray-600">
            Help reunite a lost pet with its family. Provide as much information as possible.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
            {/* Pet Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Pet Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pet Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Breed
                  </label>
                  <input
                    type="text"
                    name="breed"
                    value={formData.breed}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Golden Retriever"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the pet's appearance, color, etc."
                ></textarea>
              </div>
            </div>

            {/* Found Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Found Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Found Location *
                  </label>
                  <input
                    type="text"
                    name="foundLocation"
                    value={formData.foundLocation}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Found Date *
                  </label>
                  <input
                    type="date"
                    name="foundDate"
                    value={formData.foundDate}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Contact Information</h3>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Info *
              </label>
              <input
                type="text"
                name="contactInfo"
                value={formData.contactInfo}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                placeholder="Phone number or email"
              />
            </div>

            {/* Image Upload */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Upload a Photo (Optional)</h3>
              <div
                onClick={() => document.getElementById('fileInput').click()}
                className="border-2 border-dashed border-gray-300 p-6 rounded-md text-center cursor-pointer hover:border-blue-400 transition"
              >
                {preview ? (
                  <img src={preview} alt="Preview" className="mx-auto max-h-48 rounded-md object-cover" />
                ) : (
                  <p className="text-gray-500">Drag & drop an image here or click to select</p>
                )}
                <input
                  id="fileInput"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e.target.files[0])}
                  className="hidden"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/lost-and-found')}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportFound;
