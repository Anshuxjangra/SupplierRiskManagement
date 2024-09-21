import { createSlice } from '@reduxjs/toolkit';
import globalFunctions from '../../functions/globalFunctions';
const domainSlice = createSlice({
  name: 'domain',
  initialState: {
    domainIndex: 0,
    businessIndex: null,
  },
  reducers: {
    setPlantIndices: (state, action) => {
      const { plantName } = action.payload;
      const indices = globalFunctions.findPlantIndices(plantName);
      if (indices) {
        state.domainIndex = indices.domainIndex;
        state.businessIndex = indices.businessIndex;
      } else {
        state.domainIndex = null;
        state.businessIndex = null;
      }
    },
    setDomainSelected : (state,action)=>{
        state.domainIndex = action.payload;
        state.businessIndex = null;
    },
    setBusinessSelected : (state,action)=>{
        state.businessIndex = action.payload;
    }
  },
});

export const { setPlantIndices, setDomainSelected , setBusinessSelected } = domainSlice.actions;
export default domainSlice.reducer;
