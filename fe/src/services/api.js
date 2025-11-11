import axios from 'axios';

const API_URL = 'http://localhost:8000'; // Assuming the Django backend is running on port 8000

export const getBooks = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/books/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const getProfile = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/profile/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};
