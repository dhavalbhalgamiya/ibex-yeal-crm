import { LOADER_TABLE } from "../../storeConfig/type";

//to set the login user global state.
export const setTableLoader = value => {
  return {
    type: LOADER_TABLE,
    payload: { data: value }
  };
};
