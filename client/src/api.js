import axios from 'axios';

const API_URL = 'http://localhost:5000/api/coins';

export const getCoins = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching coins:', error);
    throw error;
  }
};

export const getCoin = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching coin ${id}:`, error);
    throw error;
  }
};

export const getChart = async (id, days = 1) => {
  try {
    const response = await axios.get(`${API_URL}/${id}/chart`, {
      params: { days }
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching chart for ${id}:`, error);
    throw error;
  }
};
