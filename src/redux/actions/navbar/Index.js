import axios from "axios";
import {
  NAVBAR_MAYBE_UPDATE_SUGGESTIONS,
  NAVBAR_UPDATE_STARRED
} from "../../storeConfig/type";
export const loadSuggestions = () => {
  return dispatch => {
    axios.get("/api/search/bookmarks/data").then(response => {
      dispatch({
        type: NAVBAR_MAYBE_UPDATE_SUGGESTIONS,
        suggestions: response.data.searchResult
      });
    });
  };
};

export const updateStarred = object => {
  return dispatch => {
    axios
      .post("api/update/bookmarks", {
        obj: object
      })
      .then(() => {
        dispatch({
          type: NAVBAR_UPDATE_STARRED,
          object
        });
        dispatch(loadSuggestions());
      });
  };
};
