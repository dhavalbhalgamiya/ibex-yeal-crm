import {
  BUSINESS_ID,
  SQR_ONE_BUSINESS,
  SQR_USERS_OPTIONS,
  BUSINESS_ALL_BUSINESS
} from "../../storeConfig/type";

//to set the login user global state.
export const setBusinessId = value => {
  return {
    type: BUSINESS_ID,
    payload: { data: value }
  };
};

export const setOneBusiness = value => {
  return {
    type: SQR_ONE_BUSINESS,
    payload: { data: value }
  };
};

export const setUsersOptions = value => {
  return {
    type: SQR_USERS_OPTIONS,
    payload: { data: value }
  };
};

export const setAllBusiness = value => {
  return {
    type: BUSINESS_ALL_BUSINESS,
    payload: { data: value }
  };
};
