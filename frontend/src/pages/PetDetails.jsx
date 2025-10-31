import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { petsAPI } from '../services/api';

const PetDetails = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPet();
  }, [id]);

  const fetchPet = async () => {
    try {
      setLoading(true);
      const data = await petsAPI.getById(id);
      setPet(data);
    } catch (error) {
      console.error('Error fetching pet details:', error);
      setError('Failed to load pet details.');
    } finally {
      setLoading(false);
    }
  };

  const getTypeEmoji = (type) => {
    const emojis = {
      dog: '🐕',
      cat: '🐈',
      bird: '🐦',
      rabbit: '🐇',
      other: '🐾'
    };
    return emojis[type] || '🐾';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading pet details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-6xl mb-4">😿</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Pet Not Found</h2>
          <p className="text-gray-600 mb-6">The pet you're looking for doesn't exist or may have been adopted.</p>
          <Link to="/adopt" className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
            Browse All Pets
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link 
        to="/adopt" 
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
      >
        ← Back to All Pets
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Pet Image */}
          <div className="md:w-1/2">
            <img 
              src={pet.image_path || '/assets/images/placeholder-pet.jpg'} 
              alt={pet.name}
              className="w-full h-96 md:h-full object-cover"
              onError={(e) => {
                e.target.src = '/assets/images/placeholder-pet.jpg';
              }}
            />
          </div>

          {/* Pet Details */}
          <div className="md:w-1/2 p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{pet.name}</h1>
                <div className="flex items-center space-x-4 text-gray-600">
                  <span className="flex items-center space-x-1">
                    <span className="text-xl">{getTypeEmoji(pet.type)}</span>
                    <span className="capitalize">{pet.type}</span>
                  </span>
                  <span>•</span>
                  <span className="capitalize">{pet.gender}</span>
                  <span>•</span>
                  <span className="capitalize">{pet.size}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                pet.status === 'available' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {pet.status === 'available' ? 'Available' : 'Adopted'}
              </span>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-1">Breed</h3>
                <p className="text-gray-900">{pet.breed || 'Mixed'}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-1">Age</h3>
                <p className="text-gray-900">{pet.age}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-1">Size</h3>
                <p className="text-gray-900 capitalize">{pet.size}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-1">Gender</h3>
                <p className="text-gray-900 capitalize">{pet.gender}</p>
              </div>
            </div>

            {/* Description */}
            {pet.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-2">About {pet.name}</h3>
                <p className="text-gray-600 leading-relaxed">{pet.description}</p>
              </div>
            )}

            {/* Shelter Information */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-700 mb-3">Shelter Information</h3>
              <div className="space-y-2">
                <p><strong>Shelter Name:</strong> {pet.shelter_name}</p>
                <p><strong>Contact:</strong> {pet.shelter_contact}</p>
              </div>
              
              {pet.status === 'available' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Interested in adopting {pet.name}?</h4>
                  <p className="text-blue-700 text-sm mb-3">
                    Contact the shelter directly using the information above to schedule a meeting.
                  </p>
                  <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
                    Contact Shelter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetDetails;