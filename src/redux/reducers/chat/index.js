import { combineReducers } from 'redux';
import chats from './chats';
import chat from './chatReducer';

const chatReducer = combineReducers({
  chats,
  chat,
});

export default chatReducer;
