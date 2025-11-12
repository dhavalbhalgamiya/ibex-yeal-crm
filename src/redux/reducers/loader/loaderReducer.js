/**
 * @description loaderReducer handle state for loaders
 */

import { LOADER_TABLE } from "../../storeConfig/type";

const initState = {
  tableLoader: false
};

const loaderReducer = (state = initState, action) => {
  switch (action.type) {
    case LOADER_TABLE:
      return {
        ...state,
        tableLoader: action.payload.data
      };
    default:
      return state;
  }
};

export default loaderReducer;
