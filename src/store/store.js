// store/store.js
import { configureStore } from '@reduxjs/toolkit';
import domainSlice from './slices/domainSlice';

const store = configureStore({
  reducer: {
    domain: domainSlice,
  },
});

export default store;
