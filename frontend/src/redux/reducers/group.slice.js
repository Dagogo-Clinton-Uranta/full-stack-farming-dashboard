import { createSlice } from '@reduxjs/toolkit';

const initialState = {
       myGroups: [], 
       allGroups: [], 
       allFarmers: [], 
       allFarmersForThisAgent: [], 
       filteredFarmers:[],
       filteredFarmersForThisAgent:[],
       allResponses: [], 
       filteredResponses:[],
       allAgents: [], 
       publicGroups: [], 
       privateGroups: [],
       groupMembers: [], 
       employeer: {}, 
       currentFarmersToDisplay:[],
       currentFarmersForThisAgent:[],
       currentResponsesToDisplay:[],
       currentDepositsToDisplay:[],
       totalPagesFarmers:1,
       totalPagesResponses:1,
       totalPagesDeposits:1,
       totalPagesFarmersForThisAgent:1,
       totalPagesFilteredFarmers:1,
       totalPagesFilteredFarmersForThisAgent:1,
       totalPagesFilteredResponses:1,
       totalPagesFilteredAgents:1,
       farmerInFocus:{},
       responseInFocus:{},
       isAgent:false,
       isAdmin:false,
       isSuperAdmin:false,
       isFarmer:false,
       tablesSet:false,


       currentCropFilter:/.*/ ,
       currentCropTypeFilter:/.*/ ,
       currentLocationFilter:/.*/ ,


       currentFormFilter:/.*/ ,

       currentAgentsToDisplay:[],
       totalPagesAgents:1,
       agentInFocus:{},

       loggedInAgent:{},

       loggedInFarmer:{},


       message: '',
      isLoading: false,
};

const groupSlice = createSlice({
  name: 'group',
  initialState,
  reducers: {
    saveMyGroup: (state, action) => {
        state.myGroups = action.payload;
    },
    saveCurrentFarmersToDisplay: (state, action) => {
      state.currentFarmersToDisplay = action.payload;
  },

  saveTablesSet: (state, action) => {
    state.tablesSet = action.payload;
},

  saveLoggedInAgent: (state, action) => {
    state.loggedInAgent = action.payload;
},

saveLoggedInFarmer: (state, action) => {
  state.loggedInFarmer = action.payload;
},

  clearCurrentFarmersToDisplay: (state, action) => {
    state.currentFarmersToDisplay = initialState.currentFarmersToDisplay;
},

  saveCurrentFarmersForThisAgent: (state, action) => {
    state.currentFarmersForThisAgent = action.payload;
},
clearCurrentFarmersForThisAgent: (state, action) => {
  state.currentFarmersForThisAgent = initialState.currentFarmersForThisAgent;
 
  state.filteredFarmersForThisAgent = initialState.filteredFarmersForThisAgent;
},
  saveCurrentResponsesToDisplay: (state, action) => {
    state.currentResponsesToDisplay = action.payload;
},

clearCurrentResponsesToDisplay: (state, action) => {
  state.currentResponsesToDisplay = [];
},

  saveCurrentAgentsToDisplay: (state, action) => {
    state.currentAgentsToDisplay = action.payload;
},

saveCurrentCropFilter: (state, action) => {
  state.currentCropFilter = action.payload;
},


saveCurrentFormFilter: (state, action) => {
  state.currentFormFilter = action.payload;
},

saveCurrentCropTypeFilter: (state, action) => {
  state.currentCropTypeFilter = action.payload;
},

saveCurrentLocationFilter: (state, action) => {
  state.currentLocationFilter = action.payload;
},

  saveFarmerInFocus: (state, action) => {
    state.farmerInFocus = action.payload;
},

saveResponseInFocus: (state, action) => {
  state.responseInFocus = action.payload;
},


clearResponseInFocus: (state, action) => {
  state.responseInFocus = {}
},


saveAgentInFocus: (state, action) => {
  state.agentInFocus = action.payload;
},
    saveAllGroup: (state, action) => {
        state.allGroups = action.payload;
    },
    saveAllFarmers: (state, action) => {
      state.allFarmers = action.payload;
  },
  saveAllFarmersForThisAgent: (state, action) => {
    state.allFarmersForThisAgent = action.payload;
},

  saveFilteredFarmers: (state, action) => {
    state.filteredFarmers = action.payload;
},

clearFilteredFarmers: (state, action) => {
  state.filteredFarmers = initialState.filteredFarmers;
},

saveFilteredFarmersForThisAgent: (state, action) => {
  state.filteredFarmersForThisAgent = action.payload;
},


saveAllResponses: (state, action) => {
  state.allResponses = action.payload;
},

saveFilteredResponses: (state, action) => {
state.filteredResponses = action.payload;
},

clearFilteredResponses: (state, action) => {
  state.filteredResponses =initialState.filteredResponses;
  },

    savePublicGroup: (state, action) => {
        state.publicGroups = action.payload;
    },
    savePrivateGroup: (state, action) => {
        state.privateGroups = action.payload;
    },
    saveTotalPagesFarmers: (state, action) => {
      state.totalPagesFarmers = action.payload;
  },
  saveTotalPagesFarmersForThisAgent: (state, action) => {
    state.totalPagesFarmersForThisAgent = action.payload;
},
  saveTotalPagesResponses: (state, action) => {
    state.totalPagesResponses = action.payload;
},

  saveTotalPagesDeposits: (state, action) => {
    state.totalPagesDeposits = action.payload;
},
saveCurrentDepositsToDisplay: (state, action) => {
  state.currentDepositsToDisplay = action.payload;
},
clearCurrentDepositsToDisplay: (state, action) => {
  state.currentDepositsToDisplay = [];
},


  saveTotalPagesFilteredFarmers: (state, action) => {
    state.totalPagesFilteredFarmers = action.payload;
},
saveTotalPagesFilteredResponses: (state, action) => {
  state.totalPagesFilteredResponses = action.payload;
},

saveTotalPagesFilteredAgents: (state, action) => {
  state.totalPagesFilteredAgents = action.payload;
},

saveIsAgent: (state, action) => {
  state.isAgent = action.payload;
},
saveIsAdmin: (state, action) => {
  state.isAdmin = action.payload;
},
saveIsSuperAdmin: (state, action) => {
  state.isSupsaveIsSuperAdmin = action.payload;
},
saveIsFarmer: (state, action) => {
  state.isFarmer = action.payload;
},



  saveTotalPagesAgents: (state, action) => {
    state.totalPagesAgents = action.payload;
},
    
    saveGroupMembers: (state, action) => {
      state.groupMembers = action.payload;
  },
    saveEmployeer: (state, action) => {
      state.employeer = action.payload;
  },
    isItLoading: (state, action) => {
      state.isLoading = action.payload;
  },
    clearGroup: (state) => {
      return {
        ...initialState,
      };
    },
  },
});

const { actions, reducer } = groupSlice;

export const {
 saveMyGroup,
 saveAllGroup,
 saveTablesSet,
 saveAllFarmers,
 saveAllFarmersForThisAgent,
 saveFilteredFarmers,
 clearFilteredFarmers,
 saveFilteredFarmersForThisAgent,
 saveAllResponses,
 saveFilteredResponses,
 clearFilteredResponses,
 saveAllAgents,
 saveCurrentFarmersToDisplay,
 clearCurrentFarmersToDisplay,
 saveCurrentFarmersForThisAgent,
 clearCurrentFarmersForThisAgent,
 saveCurrentResponsesToDisplay,
 clearCurrentResponsesToDisplay,
 saveFarmerInFocus,
 saveTotalPagesFarmers,
 saveTotalPagesFarmersForThisAgent,
 saveTotalPagesResponses,

 saveCurrentDepositsToDisplay,
 clearCurrentDepositsToDisplay,
 saveTotalPagesDeposits,

 saveCurrentCropFilter,
 saveCurrentLocationFilter,
 saveCurrentCropTypeFilter,

 saveCurrentFormFilter,

 saveCurrentAgentsToDisplay,
 saveAgentInFocus,
 saveResponseInFocus,
 clearResponseInFocus,
 saveTotalPagesAgents,
 saveTotalPagesFilteredAgents,
 saveTotalPagesFilteredFarmers,
 saveTotalPagesFilteredResponses,

 saveLoggedInAgent,
 saveLoggedInFarmer,

 saveIsAgent,
 saveIsSuperAdmin,
 saveIsAdmin,
 saveIsFarmer,

 savePublicGroup,
 savePrivateGroup,
 saveGroupMembers,
 saveEmployeer,
 isItLoading,
 clearGroup
} = actions;

export default reducer;


