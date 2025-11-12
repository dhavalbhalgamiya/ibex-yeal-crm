import { CHAT_MEMBERS, CHAT_HISTORY } from '../../storeConfig/type';

//to set the login user global state.
export const setChatMembers = (value) => {
  return {
    type: CHAT_MEMBERS,
    payload: { data: value },
  };
};

export const setChatHistory = (value) => {
  return {
    type: CHAT_HISTORY,
    payload: { data: value },
  };
};
