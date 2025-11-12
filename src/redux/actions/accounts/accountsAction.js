import { ACCOUNTS } from '../../storeConfig/type';

//to set the login user global state.
export const setAccounts = (value) => {
  return {
    type: ACCOUNTS,
    payload: { data: value },
  };
};
