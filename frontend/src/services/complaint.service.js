const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong with the server request');
  }
  return data;
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
};

export const getAllComplaints = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.rollNumber) params.append('rollNumber', filters.rollNumber);
  if (filters.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters.status && filters.status !== 'All') params.append('status', filters.status);

  const queryString = params.toString();
  const url = `${API_BASE_URL}/complaints${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url);
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`);
  return handleResponse(response);
};

export const updateComplaint = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updateData),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
