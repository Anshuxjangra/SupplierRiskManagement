import { createSlice } from '@reduxjs/toolkit';
import globalFunctions from '../../functions/globalFunctions';
const domainSlice = createSlice({
  name: 'domain',
  initialState: {
    domainIndex: 0,
    businessIndex: null,
    // plant index is used to trigger useEffect scroll when businesInd and domainInd remains same
    plantIndex : null,
    plantClicked : ""
  },
  reducers: {
    setPlantIndices: (state, action) => {
      const { plantName ,domainData } = action.payload;
      const indices = globalFunctions.findPlantIndices(plantName , domainData);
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
    },
    setPlantSelected : (state,action)=>{
      state.plantIndex = action.payload;
    },
    setPlantClicked : (state,action)=>{
      state.plantClicked = action.payload;
    }
  },
});

export const { setPlantIndices, setDomainSelected , setBusinessSelected,setPlantSelected,setPlantClicked } = domainSlice.actions;
export default domainSlice.reducer;
