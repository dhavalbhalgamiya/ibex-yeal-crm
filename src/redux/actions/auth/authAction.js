import { AUTH_LOGIN_FLAG, AUTH_LOGIN_USER } from '../../storeConfig/type';

//to set the login user global state.
export const setLoginUser = (value) => {
  return {
    type: AUTH_LOGIN_USER,
    payload: { data: value },
  };
};

//to set user login flagtrue/false
export const setLoginFlag = (value) => {
  return {
    type: AUTH_LOGIN_FLAG,
    payload: { data: value },
  };
};
