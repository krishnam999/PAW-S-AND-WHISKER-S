import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Find Your Perfect Pet Companion</h1>
          <p className="text-xl mb-8">Connecting loving homes with pets in need. Adopt, don't shop!</p>
          <div className="space-x-4">
            <Link to="/adopt" className="bg-white text-gray-950 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Adopt a Pet
            </Link>
            <Link to="/report-lost" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-950">
              Report Lost Pet
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-100 rounded-xl hover:shadow-black-900 hover:shadow-xl transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🐕</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Pet Adoption</h3>
              <p className="text-gray-600 mb-4">
                Browse through our verified pets looking for their forever homes. Each pet is vaccinated and health-checked.
              </p>
              <Link to="/adopt" className="text-blue-600 font-semibold hover:bg-blue-600 hover:text-white bg-white px-5 py-2 rounded-full">
                Browse Pets
              </Link>
            </div>

            <div className="text-center p-6 bg-blue-100 rounded-xl hover:shadow-black-900 hover:shadow-xl transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Report Lost Pet</h3>
              <p className="text-gray-600 mb-4">
                Lost your pet? Report it here and our community will help you reunite with your beloved companion.
              </p>
              <Link to="/report-lost" className="text-blue-600 font-semibold hover:bg-blue-600 hover:text-white bg-white px-5 py-2 rounded-full">
                Report Lost
              </Link>
            </div>

            <div className="text-center p-6 bg-blue-100 rounded-xl hover:shadow-black-900 hover:shadow-xl transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Report Found Pet</h3>
              <p className="text-gray-600 mb-4">
                Found a stray pet? Help reunite them with their family by reporting the found pet here.
              </p>
              <Link to="/report-found" className="text-blue-600 font-semibold hover:bg-blue-600 hover:text-white bg-white px-5 py-2 rounded-full">
                Report Found
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* External Services Section */}
      <section className="py-16 bg-blue-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Pet Care Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <a href="https://www.petsmart.com/grooming/" target="_blank" rel="noopener noreferrer" 
               className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">✂️</span>
              </div>
              <h3 className="font-semibold mb-2">Pet Grooming</h3>
              <p className="text-sm text-gray-600">Professional grooming services</p>
            </a>

            <a href="https://www.chewy.com/" target="_blank" rel="noopener noreferrer"
               className="bg-white p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🛒</span>
              </div>
              <h3 className="font-semibold mb-2">Pet Supplies</h3>
              <p className="text-sm text-gray-600">Food, toys, and accessories</p>
            </a>

            <a href="https://www.rover.com/" target="_blank" rel="noopener noreferrer"
               className="bg-white p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🐾</span>
              </div>
              <h3 className="font-semibold mb-2">Pet Sitting</h3>
              <p className="text-sm text-gray-600">Trusted pet sitters</p>
            </a>

            <a href="https://www.banfield.com/" target="_blank" rel="noopener noreferrer"
               className="bg-white p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🏥</span>
              </div>
              <h3 className="font-semibold mb-2">Veterinary Care</h3>
              <p className="text-sm text-gray-600">Health and wellness</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;