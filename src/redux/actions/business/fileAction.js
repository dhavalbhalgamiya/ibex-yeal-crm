import { FILES, FILES_ADD_FILE, FILES_DELETE_FILE,SET_PARENT_PATH } from "../../storeConfig/type";

//to set the login user global state.
export const setFiles = value => {
  return {
    type: FILES,
    payload: { data: value }
  };
};
/**
 *
 * @param {*} value
 * it is used for adding the file to current directory
 */
export const addFile = value => {
  return {
    type: FILES_ADD_FILE,
    payload: { data: value }
  };
};

/**
 *
 * @param {*} value
 * it is used to delte the file
 */
export const deleteFile = value => {
  return {
    type: FILES_DELETE_FILE,
    payload: { data: value }
  };
};

export const setParentPath = value => {
  return {
    type: SET_PARENT_PATH,
    payload: { data: value }
  };
};
