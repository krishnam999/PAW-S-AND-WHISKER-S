import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';

const emptyPet = {
  name: '',
  type: '',
  breed: '',
  age: '',
  gender: '',
  size: '',
  description: '',
  image_path: '',
  shelter_name: '',
  shelter_contact: '',
};

function Admin() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [pets, setPets] = useState([]);
  const [lostPets, setLostPets] = useState([]);
  const [foundPets, setFoundPets] = useState([]);
  const [pendingLost, setPendingLost] = useState([]);
  const [pendingFound, setPendingFound] = useState([]);
  const [modal, setModal] = useState(null); // {mode, pet, type}
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    try {
      setLoading(true);
      const [statsRes, petsRes, lostRes, foundRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.listAllPets(),
        adminAPI.listAllLost(),
        adminAPI.listAllFound(),
      ]);

      setStats(statsRes.success ? statsRes.stats : null);
      setPets(petsRes.success ? petsRes.pets : []);
      setLostPets(lostRes.success ? lostRes.items : []);
      setFoundPets(foundRes.success ? foundRes.items : []);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load admin content. Make sure you are logged in as admin.');
    } finally {
      setLoading(false);
    }
  }

  function handleModalClose() {
    setModal(null);
  }

  function handleModalOpen(mode, pet, type) {
    setModal({ mode, pet, type });
  }

  async function handlePetSubmit(ev) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const petData = {};
    for (let [key, value] of formData.entries()) petData[key] = value;

    let res;
    if (modal.mode === 'add') {
      res = await adminAPI.addPet(petData);
    } else {
      petData.id = modal.pet.id;
      res = await adminAPI.updatePet(petData);
    }

    if (res.success) {
      handleModalClose();
      loadAll();
    } else {
      alert(res.message || 'Failed to save pet.');
    }
  }

  async function handleDeletePet(id) {
    if (!window.confirm('Delete this pet?')) return;
    await adminAPI.deletePet(id);
    loadAll();
  }

  async function handleDeleteLost(id) {
    if (!window.confirm('Delete this lost pet report?')) return;
    await adminAPI.deleteLost(id);
    loadAll();
  }

  async function handleDeleteFound(id) {
    if (!window.confirm('Delete this found pet report?')) return;
    await adminAPI.deleteFound(id);
    loadAll();
  }

  async function handleLostEditSubmit(ev, lost) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const payload = { id: lost.id };
    for (let [k, v] of formData.entries()) payload[k] = v;
    const res = await adminAPI.updateLost(payload);
    if (res.success) {
      handleModalClose();
      loadAll();
    } else alert(res.message);
  }

  async function handleFoundEditSubmit(ev, found) {
    ev.preventDefault();
    const formData = new FormData(ev.target);
    const payload = { id: found.id };
    for (let [k, v] of formData.entries()) payload[k] = v;
    const res = await adminAPI.updateFound(payload);
    if (res.success) {
      handleModalClose();
      loadAll();
    } else alert(res.message);
  }

  if (loading) return <div className="text-center py-8">Loading admin panel...</div>;
  if (error) return <div className="text-center py-8 text-red-600">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard title="Total Pets" value={stats.total_pets} />
          <StatCard title="Pending Lost" value={stats.pending_lost} />
          <StatCard title="Pending Found" value={stats.pending_found} />
          <StatCard title="Total Users" value={stats.total_users} />
        </div>
      )}

      {/* Pets for Adoption */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Pets for Adoption</h2>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => handleModalOpen('add', emptyPet)}
          >
            + Add Pet
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Type</th>
                <th className="py-2 px-3">Breed</th>
                <th className="py-2 px-3">Age</th>
                <th className="py-2 px-3">Gender</th>
                <th className="py-2 px-3">Size</th>
                <th className="py-2 px-3">Shelter</th>
                <th className="py-2 px-3">Contact</th>
                <th className="py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map(pet => (
                <tr key={pet.id} className="border-b">
                  <td className="py-1 px-2">{pet.name}</td>
                  <td className="py-1 px-2">{pet.type}</td>
                  <td className="py-1 px-2">{pet.breed}</td>
                  <td className="py-1 px-2">{pet.age}</td>
                  <td className="py-1 px-2">{pet.gender}</td>
                  <td className="py-1 px-2">{pet.size}</td>
                  <td className="py-1 px-2">{pet.shelter_name}</td>
                  <td className="py-1 px-2">{pet.shelter_contact}</td>
                  <td className="py-1 px-2 space-x-2">
                    <button
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                      onClick={() => handleModalOpen('edit', pet)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => handleDeletePet(pet.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lost & Found Sections */}
      <div className="grid md:grid-cols-2 gap-8">
        <LostFoundSection
          title="Lost Pet Reports"
          items={lostPets}
          onDelete={handleDeleteLost}
        />
        <LostFoundSection
          title="Found Pet Reports"
          items={foundPets}
          onDelete={handleDeleteFound}
        />
      </div>

      {/* Modals */}
      {modal && modal.mode === 'edit_lost' && (
        <LostModal lost={modal.pet} onClose={handleModalClose} onSubmit={handleLostEditSubmit} />
      )}
      {modal && modal.mode === 'edit_found' && (
        <FoundModal found={modal.pet} onClose={handleModalClose} onSubmit={handleFoundEditSubmit} />
      )}
      {modal && (modal.mode === 'add' || modal.mode === 'edit') && (
        <PetModal mode={modal.mode} pet={modal.pet} onClose={handleModalClose} onSubmit={handlePetSubmit} />
      )}
    </div>
  );
}

function LostFoundSection({ title, items, onDelete }) {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="overflow-x-auto max-h-96">
        <table className="min-w-full bg-white border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-3">Type</th>
              <th className="py-2 px-3">Breed</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Reported</th>
              <th className="py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b">
                <td className="py-1 px-2">{item.type}</td>
                <td className="py-1 px-2">{item.breed}</td>
                <td className="py-1 px-2">{item.status}</td>
                <td className="py-1 px-2">{item.created_at?.slice(0, 10)}</td>
                <td className="py-1 px-2">
                  <button
                    className="bg-red-600 text-white px-2 py-1 rounded"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PetModal({ mode, pet, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg relative p-8">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-900">✕</button>
        <h3 className="text-xl font-bold mb-4">{mode === 'add' ? 'Add New Pet' : 'Edit Pet'}</h3>
        <form onSubmit={onSubmit} className="grid grid-cols-2 gap-4">
          {Object.keys(emptyPet).map(key => (
            key !== 'description' && key !== 'image_path' && (
              <div key={key}>
                <label className="text-sm capitalize">{key.replace('_', ' ')}</label>
                <input name={key} defaultValue={pet[key]} className="w-full border px-2 py-1 rounded" />
              </div>
            )
          ))}
          <div className="col-span-2 mt-2 flex justify-end">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              {mode === 'add' ? 'Add Pet' : 'Update Pet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function LostModal({ lost, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg relative p-8">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-900">✕</button>
        <h3 className="text-xl font-bold mb-4">Edit Lost Report</h3>
        <form onSubmit={e => onSubmit(e, lost)} className="grid grid-cols-2 gap-4">
          <div><label className="text-sm">Name</label><input name="name" defaultValue={lost.name} className="w-full border px-2 py-1 rounded" /></div>
          <div><label className="text-sm">Type</label><input name="type" defaultValue={lost.type} className="w-full border px-2 py-1 rounded" /></div>
          <div><label className="text-sm">Breed</label><input name="breed" defaultValue={lost.breed} className="w-full border px-2 py-1 rounded" /></div>
          <div className="col-span-2 mt-2 flex justify-end">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Update Lost Report</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FoundModal({ found, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg relative p-8">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-900">✕</button>
        <h3 className="text-xl font-bold mb-4">Edit Found Report</h3>
        <form onSubmit={e => onSubmit(e, found)} className="grid grid-cols-2 gap-4">
          <div><label className="text-sm">Type</label><input name="type" defaultValue={found.type} className="w-full border px-2 py-1 rounded" /></div>
          <div><label className="text-sm">Breed</label><input name="breed" defaultValue={found.breed} className="w-full border px-2 py-1 rounded" /></div>
          <div className="col-span-2 mt-2 flex justify-end">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Update Found Report</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const StatCard = ({ title, value }) => (
  <div className="p-4 bg-white rounded shadow text-center">
    <div className="text-sm text-gray-600">{title}</div>
    <div className="text-2xl font-bold">{value}</div>
  </div>
);

export default Admin;
