const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to load dashboard statistics');
  }
  return data;
};
