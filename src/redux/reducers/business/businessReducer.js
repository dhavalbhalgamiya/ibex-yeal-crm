/**
 * @description BusinessReducer handle state for business
 */

import {
  BUSINESS_ID,
  SQR_ONE_BUSINESS,
  SQR_USERS_OPTIONS,
  BUSINESS_ALL_BUSINESS
} from "../../storeConfig/type";

const initState = {
  businessId: "",
  oneBusiness: {},
  userOptions: [],
  allBusiness: []
};

const businessReducer = (state = initState, action) => {
  switch (action.type) {
    case BUSINESS_ID:
      return {
        ...state,
        businessId: action.payload.data
      };
    case SQR_ONE_BUSINESS:
      return {
        ...state,
        oneBusiness: action.payload.data
      };
    case SQR_USERS_OPTIONS:
      return {
        ...state,
        userOptions: action.payload.data
      };
    case BUSINESS_ALL_BUSINESS:
      return {
        ...state,
        allBusiness: action.payload.data
      };

    default:
      return state;
  }
};

export default businessReducer;
