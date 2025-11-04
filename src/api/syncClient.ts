// React Native client-side sync API calls
import axios from 'axios';

const API_URL = 'https://your-backend-url.com'; // Replace with your backend URL

export const pushSync = async (users, workouts) => {
  try {
    const response = await axios.post(`${API_URL}/sync/push`, { users, workouts });
    return response.data;
  } catch (error) {
    console.error('Push sync failed:', error);
    throw error;
  }
};

export const pullSync = async (since) => {
  try {
    const response = await axios.get(`${API_URL}/sync/pull`, { params: { since } });
    return response.data;
  } catch (error) {
    console.error('Pull sync failed:', error);
    throw error;
  }
};
