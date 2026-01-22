import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/* Mock data for Roofing & Gutter Services */
const mockServices = [
  {
    id: 1,
    name: 'Roof Installation',
    description: 'Professional roof installation services',
  },
  {
    id: 2,
    name: 'Gutter Cleaning',
    description: 'Complete gutter cleaning and maintenance',
  },
  {
    id: 3,
    name: 'Roof Repair',
    description: 'Leak fixing and roof restoration',
  },
];

export const fetchServices = createAsyncThunk(
  'services/fetchServices',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockServices;
  }
);

const serviceSlice = createSlice({
  name: 'services',
  initialState: {
    services: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchServices.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

/* 🔴 THIS LINE WAS MISSING BEFORE */
export default serviceSlice.reducer;
