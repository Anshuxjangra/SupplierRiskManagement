// store/store.js
import { configureStore } from '@reduxjs/toolkit';
import domainSlice from './slices/domainSlice';
import RestApiReducer from './reducers/restApiReducers';

const store = configureStore({
  reducer: {
    domain: domainSlice,
    restApiState : RestApiReducer,

  },
});

export default store;
