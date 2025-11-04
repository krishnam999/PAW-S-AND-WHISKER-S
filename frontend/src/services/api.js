// Determine API base URL based on environment
const getApiBase = () => {
  // Check if running in development mode
  if (typeof window !== 'undefined' && window.location) {
    const hostname = window.location.hostname;
    const port = window.location.port;

    // Development environment
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return '/api';
    }

    // Production environment - use environment variable or default to Render
    return import.meta.env.VITE_API_BASE_URL || 'https://pet-adoption-backend.onrender.com/api';
  }

  return '/api';
};

const API_BASE = getApiBase();

export const authAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_BASE}/auth.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'login', email, password })
    });
    return response.json();
  },

  adminLogin: async (username, password) => {
    const response = await fetch(`${API_BASE}/auth.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'admin_login', username, password })
    });
    return response.json();
  },

  register: async (name, email, password) => {
    const response = await fetch(`${API_BASE}/auth.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'register', name, email, password })
    });
    return response.json();
  },

  logout: async () => {
    const response = await fetch(`${API_BASE}/auth.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'logout' })
    });
    return response.json();
  },

  checkAuth: async () => {
    const response = await fetch(`${API_BASE}/auth.php`, {
      credentials: 'include'
    });
    return response.json();
  }
};

export const petsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/pets.php`);
    if (!response.ok) {
      const text = await response.text().catch(() => '');
      console.error('petsAPI.getAll failed:', response.status, text);
      throw new Error(`Failed to fetch pets: ${response.status}`);
    }
    try {
      return await response.json();
    } catch (e) {
      const text = await response.text().catch(() => '');
      console.error('petsAPI.getAll JSON parse error:', e, text);
      throw e;
    }
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE}/pets.php?id=${id}`);
    return response.json();
  }
};

export const lostPetsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/lost-pets.php`);
    return response.json();
  },

  report: async (data) => {
    // If data is FormData, send it as is, otherwise convert to JSON
    const headers = data instanceof FormData ? {} : { 'Content-Type': 'application/json' };
    const body = data instanceof FormData ? data : JSON.stringify(data);

    const response = await fetch(`${API_BASE}/lost-pets.php`, {
      method: 'POST',
      headers,
      body
    });
    return response.json();
  }
};

export const foundPetsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/found-pets.php`);
    return response.json();
  },

  report: async (data) => {
    // If data is FormData, send it as is, otherwise convert to JSON
    const headers = data instanceof FormData ? {} : { 'Content-Type': 'application/json' };
    const body = data instanceof FormData ? data : JSON.stringify(data);

    const response = await fetch(`${API_BASE}/found-pets.php`, {
      method: 'POST',
      headers,
      body
    });
    return response.json();
  }
};

export const adminAPI = {
  getStats: async () => {
    const response = await fetch(`${API_BASE}/admin.php?action=stats`, { credentials: 'include' });
    return response.json();
  },
  listAllPets: async () => {
    const res = await fetch(`${API_BASE}/admin.php?action=list_pets`, { credentials: 'include' });
    return res.json();
  },
  addPet: async (pet) => {
    const res = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'add_pet', ...pet })
    });
    return res.json();
  },
  updatePet: async (pet) => {
    const res = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'update_pet', ...pet })
    });
    return res.json();
  },
  deletePet: async (petId) => {
    const res = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'delete_pet', pet_id: petId })
    });
    return res.json();
  },
  listAllLost: async () => {
    const res = await fetch(`${API_BASE}/admin.php?action=list_reports&type=lost&status=all`, { credentials: 'include' });
    return res.json();
  },
  listAllFound: async () => {
    const res = await fetch(`${API_BASE}/admin.php?action=list_reports&type=found&status=all`, { credentials: 'include' });
    return res.json();
  },
  deleteLost: async (reportId) => {
    const response = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'delete_lost', report_id: reportId })
    });
    return response.json();
  },
  deleteFound: async (reportId) => {
    const response = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'delete_found', report_id: reportId })
    });
    return response.json();
  },
  updateLost: async (lost) => {
    const res = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'update_lost', ...lost })
    });
    return res.json();
  },
  updateFound: async (found) => {
    const res = await fetch(`${API_BASE}/admin.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'update_found', ...found })
    });
    return res.json();
  },
};