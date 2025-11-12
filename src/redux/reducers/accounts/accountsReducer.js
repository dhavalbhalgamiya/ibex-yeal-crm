/**
 * @description AccountsReducer handle state for accounts
 */

import { ACCOUNTS } from '../../storeConfig/type';

const initState = {
  accounts: [],
};

const accountsReducer = (state = initState, action) => {
  switch (action.type) {
    case ACCOUNTS:
      return {
        ...state,
        accounts: action.payload.data,
      };

    default:
      return { ...state };
  }
};

export default accountsReducer;
