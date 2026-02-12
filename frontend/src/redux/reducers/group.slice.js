import { createSlice } from '@reduxjs/toolkit';

const initialState = {
       myGroups: [], 
       allGroups: [], 
       allFarmers: [], 
       allRetailerFarmers: [],
       allProducts: [], 
       currentProductsToDisplay: [], 
       allAdmins: [], 
       allUsers: [],
       allSuperAdmins: [], 
       allFarmersForThisAgent: [], 
       filteredFarmers:[],
       filteredRetailers:[],
       filteredFarmersForThisAgent:[],
       allForms: [], 
       allRequests: [],
       allRequestsForOneRetailer: [],
       allProductsForOneRetailer: [],
       productsForRequestInFocus:{},
       allRetailers: [],
       allLoans: [],
       filteredForms:[],
       allResponses: [],
       allRetailerProducts: [],
       specificResponse: [],
       allResponsesAdmin: [], 
       specificResponseToDisplay: {},
       currentRetailersToDislay:[],
       filteredResponses:[],
       filteredResponsesAdmin:[],
       allAgents: [], 
       publicGroups: [], 
       privateGroups: [],
       groupMembers: [], 
       employeer: {}, 
       currentFarmersToDisplay:[],
       currentRetailerFarmersToDisplay:[],
       currentFarmersForThisAgent:[],
       currentResponsesToDisplay:[],
       currentResponsesToDisplayAdmin:[],
       currentDepositsToDisplay:[],
       currentFormsToDisplay:[],
       currentRetailersToDisplay:[],

       totalPagesFarmers:1,
       totalPagesResponses:1,
       totalPagesResponsesAdmin:1,
       totalPagesForms:1,
       totalPagesDeposits:1,
       totalPagesFarmersForThisAgent:1,
       totalPagesFilteredFarmers:1,
       totalPagesFilteredFarmersForThisAgent:1,
       totalPagesFilteredResponses:1,
       totalPagesFilteredResponsesAdmin:1,
       totalPagesFilteredAgents:1,
       farmerInFocus:{},
       retailerInFocus:{},
       loanInFocus:{},
       adminInFocus:{},
       inputToUpdateInFocus:{},
       productInFocus:'',
       responseInFocus:{},
       retailerInFocus:{},
       formInFocus:{},
       isAgent:false,
       isAdmin:false,
       isSuperAdmin:false,
       isFarmer:false,
       tablesSet:false,
      chatGptAnswer:'',
      firstName:" ",
       lastName:" ",
       email:" ",
       password:" ",

       currentCropFilter:/.*/ ,
       currentCropTypeFilter:/.*/ ,
       currentLocationFilter:/.*/ ,


       currentFormFilter:/.*/ ,

       currentAgentsToDisplay:[],
       totalPagesAgents:1,
       agentInFocus:{},
       retailerScoreRedux:{},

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

  saveCurrentRetailerFarmersToDisplay: (state, action) => {
    state.currentRetailerFarmersToDisplay = action.payload;
},
clearCurrentRetailerFarmersToDisplay: (state, action) => {
  state.currentRetailerFarmersToDisplay = [];
},

saveCurrentRetailersToDisplay: (state, action) => {
  state.currentRetailersToDisplay = action.payload;
},
clearCurrentRetailersToDisplay: (state, action) => {
state.currentRetailersToDisplay = [];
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
  state.currentFarmersForThisAgent = [];
 
  state.filteredFarmersForThisAgent = [];
},
  saveCurrentResponsesToDisplay: (state, action) => {
    state.currentResponsesToDisplay = action.payload;
},
saveProductsForRequestInFocus: (state, action) => {
  state.productsForRequestInFocus = action.payload;
},
saveCurrentResponsesToDisplayAdmin: (state, action) => {
  state.currentResponsesToDisplayAdmin = action.payload;
},

clearCurrentResponsesToDisplay: (state, action) => {
  state.currentResponsesToDisplay = [];
},
clearAllResponsesToDisplayAdmin: (state, action) => {
  state.currentResponsesToDisplayAdmin = [];
  state.allResponsesAdmin = [];
},

saveCurrentFormsToDisplay: (state, action) => {
  state.currentFormsToDisplay = action.payload;
},

clearCurrentFormsToDisplay: (state, action) => {
state.currentFormsToDisplay = [];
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

saveSpecificResponseToDisplay: (state, action) => {
  state.specificResponseToDisplay = action.payload;
},

saveCurrentLocationFilter: (state, action) => {
  state.currentLocationFilter = action.payload;
},
saveRequestInFocus: (state, action) => {
  state.requestInFocus = action.payload;
},
  saveFarmerInFocus: (state, action) => {
    state.farmerInFocus = action.payload;
},
saveRetailerInFocus: (state, action) => {
  state.retailerInFocus = action.payload;
},
saveLoanInFocus: (state, action) => {
  state.loanInFocus = action.payload;
},
saveAdminInFocus: (state, action) => {
  state.adminInFocus = action.payload;
},

saveInputToUpdateInFocus: (state, action) => {
  state.inputToUpdateInFocus = action.payload;
},

saveProductInFocus: (state, action) => {
  state.productInFocus = action.payload;
},

saveResponseInFocus: (state, action) => {
  state.responseInFocus = action.payload;
},
saveRetailerInFocus: (state, action) => {
  state.retailerInFocus = action.payload;
},


clearResponseInFocus: (state, action) => {
  state.responseInFocus = {}
},

clearRetailerInFocus: (state, action) => {
  state.retailerInFocus = {}
},

saveFormInFocus: (state, action) => {
  state.formInFocus = action.payload;
},


clearFormInFocus: (state, action) => {
  state.formInFocus = {}
},

clearFarmerInFocus: (state, action) => {
  state.farmerInFocus = {}
},
clearLoanInFocus: (state, action) => {
  state.loanInFocus = {}
},



saveAgentInFocus: (state, action) => {
  state.agentInFocus = action.payload;
},

saveRetailerScoreRedux: (state, action) => {
  state.retailerScoreRedux = action.payload;
},
    saveAllGroup: (state, action) => {
        state.allGroups = action.payload;
    },
    saveAllFarmers: (state, action) => {
      state.allFarmers = action.payload;
  },
  saveAllRetailerFarmers: (state, action) => {
    state.allRetailerFarmers = action.payload;
},
  saveAllProducts: (state, action) => {
    state.allProducts = action.payload;
},
saveChatGptAnswer: (state, action) => {
  state.chatGptAnswer = action.payload;
},
saveCurrentProductsToDisplay: (state, action) => {
  state.currentProductsToDisplay = action.payload;
},
  saveAllAdmins: (state, action) => {
    state.allAdmins = action.payload;
},

saveAllUsers: (state, action) => {
  state.allUsers = action.payload;
},

saveAllSuperAdmins: (state, action) => {
  state.allSuperAdmins = action.payload;
},
  saveAllFarmersForThisAgent: (state, action) => {
    state.allFarmersForThisAgent = action.payload;
},

  saveFilteredFarmers: (state, action) => {
    state.filteredFarmers = action.payload;
},

saveFilteredRetailers: (state, action) => {
  state.filteredRetailers = action.payload;
},

clearFilteredRetailers: (state, action) => {
  state.filteredRetailers = initialState.filteredRetailers;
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
saveAllRetailerProducts: (state, action) => {
  state.allRetailerProducts = action.payload;
},

saveAllResponsesAdmin: (state, action) => {
  state.allResponsesAdmin = action.payload;
},

saveFilteredResponses: (state, action) => {
state.filteredResponses = action.payload;
},
saveFilteredResponsesAdmin: (state, action) => {
  state.filteredResponsesAdmin = action.payload;
  },

clearFilteredResponses: (state, action) => {
  state.filteredResponses =initialState.filteredResponses;
  },

  saveAllForms: (state, action) => {
    state.allForms = action.payload;
  },
  saveAllRequests: (state, action) => {
    state.allRequests = action.payload;
},
saveAllRequestsForOneRetailer: (state, action) => {
  state.allRequestsForOneRetailer = action.payload;
},
saveAllProductsForOneRetailer: (state, action) => {
  state.allProductsForOneRetailer = action.payload;
},
saveAllRetailers: (state, action) => {
  state.allRetailers = action.payload;
},

saveAllLoans: (state, action) => {
  state.allLoans = action.payload;
},
  saveFilteredFormss: (state, action) => {
    state.filteredFormss = action.payload;
    },
    
    clearFilteredForms: (state, action) => {
      state.filteredForms =initialState.filteredForms;
      },
      
    
      saveFirstName: (state, action) => {
        state.firstName = action.payload;
      },
      saveLastName: (state, action) => {
        state.lastName = action.payload;
      },
      saveEmail: (state, action) => {
        state.email = action.payload;
      },
      savePassword: (state, action) => {
        state.password = action.payload;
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
saveTotalPagesResponsesAdmin: (state, action) => {
  state.totalPagesResponseAdmin = action.payload;
},

saveTotalPagesForms: (state, action) => {
  state.totalPagesForms = action.payload;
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

saveTotalPagesFilteredResponsesAdmin: (state, action) => {
  state.totalPagesFilteredResponsesAdmin = action.payload;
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
  state.isSuperAdmin = action.payload;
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
 saveAllRetailerFarmers,
 saveAllProducts,
 saveCurrentProductsToDisplay,
 saveAllAdmins,
 saveAllUsers,
 saveChatGptAnswer,
 saveAllSuperAdmins,
 saveAllFarmersForThisAgent,
 saveFilteredRetailers,
 clearFilteredRetailers,
 saveFilteredFarmers,
 clearFilteredFarmers,
 saveFilteredFarmersForThisAgent,
 saveAllResponses,
 saveAllRetailerProducts,
 saveAllResponsesAdmin,
 saveAllForms,
 saveAllRequests,
 saveAllRequestsForOneRetailer,
 saveAllProductsForOneRetailer,
 saveAllRetailers,
 
 saveAllLoans,
 saveFilteredResponses,
 saveFilteredResponsesAdmin,
 clearFilteredResponses,
 saveFilteredForms,
 clearFilteredForms,
 saveAllAgents,
 saveCurrentFarmersToDisplay,
 saveCurrentRetailerFarmersToDisplay,
 clearCurrentRetailerFarmersToDisplay,
 clearCurrentFarmersToDisplay,

 saveCurrentRetailersToDisplay,
 clearCurrentRetailersToDisplay,

 saveCurrentFarmersForThisAgent,
 clearCurrentFarmersForThisAgent,
 saveCurrentResponsesToDisplay,
 saveCurrentResponsesToDisplayAdmin,
 clearAllResponsesToDisplayAdmin,
 clearCurrentResponsesToDisplay,
 saveCurrentFormsToDisplay,
 clearCurrentFormsToDisplay,
 saveFarmerInFocus,
 clearFarmerInFocus,
 
 saveLoanInFocus,
 clearLoanInFocus,
 saveAdminInFocus,
 saveInputToUpdateInFocus,
 saveFirstName,
 saveLastName,
 saveEmail,
 savePassword,

 saveProductInFocus,
 saveTotalPagesFarmers,
 saveTotalPagesFarmersForThisAgent,
 saveTotalPagesResponses,
 saveTotalPagesResponsesAdmin,
 saveTotalPagesForms,

 saveCurrentDepositsToDisplay,
 clearCurrentDepositsToDisplay,
 saveTotalPagesDeposits,

 saveCurrentCropFilter,
 saveCurrentLocationFilter,
 saveCurrentCropTypeFilter,

 saveCurrentFormFilter,

 saveSpecificResponseToDisplay,

 saveCurrentAgentsToDisplay,
 saveProductsForRequestInFocus,
 saveAgentInFocus,
 saveRetailerScoreRedux,
 saveResponseInFocus,
 saveRetailerInFocus,
 clearResponseInFocus,
 clearRetailerInFocus,
 saveFormInFocus,
 clearFormInFocus,
 saveTotalPagesAgents,
 saveTotalPagesFilteredAgents,
 saveTotalPagesFilteredFarmers,
 saveTotalPagesFilteredResponses,
 saveTotalPagesFilteredResponsesAdmin,
 saveRequestInFocus,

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


