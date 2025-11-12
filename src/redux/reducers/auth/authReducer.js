/**
 * @description authReducer handle state for authentication
 */

import { AUTH_LOGIN_FLAG, AUTH_LOGIN_USER } from '../../storeConfig/type';

const initState = {
  userRole: 'admin',
  loginUser: {},
  loginFlag: false,
};

const authReducer = (state = initState, action) => {
  switch (action.type) {
    case AUTH_LOGIN_USER:
      return {
        ...state,
        loginUser: action.payload.data,
      };
    case AUTH_LOGIN_FLAG:
      return { ...state, loginFlag: action.payload.data };
    default:
      return { ...state };
  }
};

export default authReducer;
