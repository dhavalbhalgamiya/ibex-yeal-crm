/**
 * @description FileReducer handle state for files
 */

import {
  FILES,
  FILES_ADD_FILE,
  FILES_DELETE_FILE,
  SET_PARENT_PATH
} from "../../storeConfig/type";

const initState = {
  files: [],
  parentPath: ""
};

const fileReducer = (state = initState, action) => {
  switch (action.type) {
    case FILES:
      return {
        ...state,
        files: action.payload.data
      };
    case FILES_ADD_FILE:
      return {
        ...state,
        files: [...state.files, action.payload.data]
      };
    case FILES_DELETE_FILE:
      return {
        ...state,
        files: [
          ...state.files.slice(0, action.payload.data),
          ...state.files.slice(action.payload.data + 1)
        ]
      };
    case SET_PARENT_PATH:
      return {
        ...state,
        parentPath: action.payload.data
      };
    default:
      return state;
  }
};

export default fileReducer;
