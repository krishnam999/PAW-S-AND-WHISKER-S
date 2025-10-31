import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { lostPetsAPI, foundPetsAPI } from '../services/api';

const LostAndFound = () => {
  const [lostPets, setLostPets] = useState([]);
  const [foundPets, setFoundPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const [lostData, foundData] = await Promise.all([
        lostPetsAPI.getAll(),
        foundPetsAPI.getAll()
      ]);
      setLostPets(lostData);
      setFoundPets(foundData);
    } catch (error) {
      console.error('Error fetching reports:', error);
      setError('Failed to load reports. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Filter reports based on search term and type
  const filteredLostPets = lostPets.filter(pet => {
    const matchesSearch = searchTerm === '' || 
      pet.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.breed?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.last_seen_location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || pet.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const filteredFoundPets = foundPets.filter(pet => {
    const matchesSearch = searchTerm === '' || 
      pet.breed?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.found_location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || pet.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const ReportCard = ({ report, type }) => {
    const isLost = type === 'lost';
    const bgColor = isLost ? 'bg-red-50' : 'bg-green-50';
    const borderColor = isLost ? 'border-red-200' : 'border-green-200';
    const badgeColor = isLost ? 'bg-red-500' : 'bg-green-500';
    const icon = isLost ? '🔍' : '🏠';
    const statusColor = report.status === 'found' || report.status === 'reunited' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-gray-100 text-gray-800';

    return (
      <div className={`${bgColor} ${borderColor} border rounded-lg p-6 hover:shadow-md transition-shadow duration-300`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{icon}</span>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">
                {isLost ? report.name : `Found ${report.type}`}
              </h3>
              {report.breed && (
                <p className="text-sm text-gray-600 capitalize">{report.breed}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className={`${badgeColor} text-white text-xs px-2 py-1 rounded-full`}>
              {isLost ? 'LOST' : 'FOUND'}
            </span>
            {(report.status === 'found' || report.status === 'reunited') && (
              <span className={`${statusColor} text-xs px-2 py-1 rounded-full`}>
                {report.status === 'found' ? 'FOUND!' : 'REUNITED!'}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <span className="font-medium w-20">Location:</span>
            <span>{isLost ? report.last_seen_location : report.found_location}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium w-20">Date:</span>
            <span>
              {new Date(isLost ? report.last_seen_date : report.found_date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </span>
          </div>
          <div className="flex items-center">
            <span className="font-medium w-20">Contact:</span>
            <span className="text-blue-600">{report.contact_info}</span>
          </div>
        </div>

        {report.description && (
          <div className="mb-4">
            <p className="text-sm text-gray-700 line-clamp-3">{report.description}</p>
          </div>
        )}

        {report.image_path && (
          <div className="mb-4">
            <img 
              src={report.image_path} 
              alt={isLost ? report.name : `Found ${report.type}`}
              className="w-full h-48 object-cover rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}

        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>Reported {new Date(report.created_at).toLocaleDateString()}</span>
          {report.user_id && (
            <span>By user</span>
          )}
        </div>
      </div>
    );
  };

  const EmptyState = ({ type }) => (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">
        {type === 'lost' ? '😿' : type === 'found' ? '🏠' : '🐾'}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {type === 'all' 
          ? 'No reports found' 
          : type === 'lost' 
          ? 'No lost pet reports' 
          : 'No found pet reports'}
      </h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        {type === 'all' 
          ? 'There are currently no lost or found pet reports matching your criteria.' 
          : `There are currently no ${type} pet reports matching your criteria.`}
      </p>
      <div className="space-x-4">
        <Link
          to="/report-lost"
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition duration-200 font-medium"
        >
          Report Lost Pet
        </Link>
        <Link
          to="/report-found"
          className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-200 font-medium"
        >
          Report Found Pet
        </Link>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading reports...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-2xl mx-auto">
          <div className="flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
          <button
            onClick={fetchReports}
            className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const showLostPets = activeTab === 'all' || activeTab === 'lost';
  const showFoundPets = activeTab === 'all' || activeTab === 'found';

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Lost & Found Pets</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Help reunite lost pets with their families. Browse recent lost and found pet reports in our community.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
        <Link
          to="/report-lost"
          className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition duration-200 text-center font-semibold flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Report Lost Pet
        </Link>
        <Link
          to="/report-found"
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition duration-200 text-center font-semibold flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Report Found Pet
        </Link>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Reports
            </label>
            <input
              type="text"
              placeholder="Search by name, breed, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="bird">Bird</option>
              <option value="rabbit">Rabbit</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Results Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Results
            </label>
            <div className="text-gray-600">
              Showing {filteredLostPets.length + filteredFoundPets.length} reports
              {searchTerm && ` for "${searchTerm}"`}
              {filterType !== 'all' && ` • Type: ${filterType}`}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-6 py-3 font-medium border-b-2 transition duration-200 ${
            activeTab === 'all'
              ? 'text-blue-600 border-blue-600'
              : 'text-gray-500 border-transparent hover:text-gray-700'
          }`}
        >
          All Reports ({filteredLostPets.length + filteredFoundPets.length})
        </button>
        <button
          onClick={() => setActiveTab('lost')}
          className={`px-6 py-3 font-medium border-b-2 transition duration-200 ${
            activeTab === 'lost'
              ? 'text-red-600 border-red-600'
              : 'text-gray-500 border-transparent hover:text-gray-700'
          }`}
        >
          Lost Pets ({filteredLostPets.length})
        </button>
        <button
          onClick={() => setActiveTab('found')}
          className={`px-6 py-3 font-medium border-b-2 transition duration-200 ${
            activeTab === 'found'
              ? 'text-green-600 border-green-600'
              : 'text-gray-500 border-transparent hover:text-gray-700'
          }`}
        >
          Found Pets ({filteredFoundPets.length})
        </button>
      </div>

      {/* Reports Grid */}
      <div className="space-y-12">
        {/* Lost Pets Section */}
        {showLostPets && (
          <section>
            <h2 className="text-2xl font-bold text-red-600 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Lost Pets Looking for Home
              {filteredLostPets.length > 0 && (
                <span className="ml-2 bg-red-100 text-red-800 text-sm px-2 py-1 rounded-full">
                  {filteredLostPets.length} {filteredLostPets.length === 1 ? 'pet' : 'pets'}
                </span>
              )}
            </h2>
            
            {filteredLostPets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLostPets.map(pet => (
                  <ReportCard key={`lost-${pet.id}`} report={pet} type="lost" />
                ))}
              </div>
            ) : (
              <EmptyState type="lost" />
            )}
          </section>
        )}

        {/* Found Pets Section */}
        {showFoundPets && (
          <section>
            <h2 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Found Pets Waiting for Owners
              {filteredFoundPets.length > 0 && (
                <span className="ml-2 bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                  {filteredFoundPets.length} {filteredFoundPets.length === 1 ? 'pet' : 'pets'}
                </span>
              )}
            </h2>
            
            {filteredFoundPets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFoundPets.map(pet => (
                  <ReportCard key={`found-${pet.id}`} report={pet} type="found" />
                ))}
              </div>
            ) : (
              <EmptyState type="found" />
            )}
          </section>
        )}

        {/* Empty State for All Tabs */}
        {activeTab === 'all' && filteredLostPets.length === 0 && filteredFoundPets.length === 0 && (
          <EmptyState type="all" />
        )}
      </div>

      {/* Help Section */}
      <div className="mt-12 bg-blue-50 rounded-xl p-8 border border-blue-200">
        <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          How You Can Help
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-blue-700">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">👀</span>
            </div>
            <p>Keep an eye out for pets matching these descriptions in your neighborhood</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📱</span>
            </div>
            <p>Share these posts on social media to reach more people in the community</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🏠</span>
            </div>
            <p>Provide temporary shelter if you find a lost pet and can do so safely</p>
          </div>
        </div>
      </div>

      {/* Safety Tips */}
      <div className="mt-8 bg-yellow-50 rounded-xl p-6 border border-yellow-200">
        <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          Important Safety Tips
        </h4>
        <ul className="text-yellow-700 text-sm space-y-2">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Always approach lost pets cautiously and avoid sudden movements</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Check for identification tags or microchips if possible</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Contact local animal control if a pet appears dangerous or injured</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Never put yourself in dangerous situations while trying to help</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LostAndFound;