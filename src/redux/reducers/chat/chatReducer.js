/**
 * @description authReducer handle state for authentication
 */

import { CHAT_HISTORY, CHAT_MEMBERS } from '../../storeConfig/type';

const initState = {
  chatMembers: [],
  chatHistory: [],
};

const chat = (state = initState, action) => {
  switch (action.type) {
    case CHAT_MEMBERS:
      return {
        ...state,
        chatMembers: action.payload.data,
      };
    case CHAT_HISTORY:
      return { ...state, chatHistory: action.payload.data };
    default:
      return { ...state };
  }
};

export default chat;
