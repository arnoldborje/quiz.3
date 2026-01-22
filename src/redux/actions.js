// src/redux/actions.js
import axios from 'axios';

export const fetchServices = () => async dispatch => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/services/');  // Full URL
    dispatch({ type: 'FETCH_SERVICES_SUCCESS', payload: response.data });
  } catch (error) {
    dispatch({ type: 'FETCH_SERVICES_ERROR', payload: error });
  }
};

export const fetchUsers = () => async dispatch => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/users/');  // Full URL
    dispatch({ type: 'FETCH_USERS_SUCCESS', payload: response.data });
  } catch (error) {
    dispatch({ type: 'FETCH_USERS_ERROR', payload: error });
  }
};
