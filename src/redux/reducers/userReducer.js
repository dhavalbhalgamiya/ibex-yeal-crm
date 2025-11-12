import { USERS } from "../storeConfig/type";

const initState = {
  users: []
};
export const userReducer = (state = initState, action) => {
  switch (action.type) {
    case USERS: {
      return { ...state, users: action.payload.data };
    }
    default: {
      return state;
    }
  }
};
