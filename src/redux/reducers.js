const initialState = {
  services: [],
  users: [],
  loading: false,
  error: null
};

export const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_SERVICES_SUCCESS':
      return { ...state, services: action.payload };
    case 'FETCH_USERS_SUCCESS':
      return { ...state, users: action.payload };
    case 'FETCH_SERVICES_ERROR':
    case 'FETCH_USERS_ERROR':
      console.error("Error fetching data:", action.payload);
      return { ...state, error: action.payload };
    default:
      return state;
  }
};
