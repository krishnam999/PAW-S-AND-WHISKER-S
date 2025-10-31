import React from 'react';
import { Link } from 'react-router-dom';

const PetCard = ({ pet }) => {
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

  const getGenderEmoji = (gender) => {
    return gender === 'male' ? '♂️' : '♀️';
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img 
          src={pet.image_path || '/assets/images/placeholder-pet.jpg'} 
          alt={pet.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = '/assets/images/placeholder-pet.jpg';
          }}
        />
        <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md">
          <span className="text-xl">{getTypeEmoji(pet.type)}</span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {pet.status === 'available' ? 'Available' : 'Adopted'}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
          <span className="text-lg">{getGenderEmoji(pet.gender)}</span>
        </div>
        
        <div className="space-y-2 text-gray-600">
          <div className="flex justify-between">
            <span className="font-medium">Breed:</span>
            <span>{pet.breed || 'Mixed'}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Age:</span>
            <span>{pet.age}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Size:</span>
            <span className="capitalize">{pet.size}</span>
          </div>
        </div>

        {pet.description && (
          <p className="mt-3 text-gray-600 text-sm line-clamp-2">
            {pet.description}
          </p>
        )}

        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Shelter: {pet.shelter_name}</p>
          </div>
          <Link 
            to={`/adopt/${pet.id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200 font-semibold"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PetCard;