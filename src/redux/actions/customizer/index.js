import {
  CUSTOMIZER_CHANGE_MODE,
  CUSTOMIZER_COLLAPSE_SIDEBAR,
  CUSTOMIZER_CHANGE_NAVBAR_COLOR,
  CUSTOMIZER_CHANGE_NAVBAR_TYPE,
  CUSTOMIZER_CHANGE_FOOTER_TYPE,
  CUSTOMIZER_CHANGE_MENU_COLOR,
  CUSTOMIZER_HIDE_SCROLL_TO_TOP
} from "../../storeConfig/type";

export const changeMode = mode => {
  return dispatch => dispatch({ type: CUSTOMIZER_CHANGE_MODE, mode });
};

export const collapseSidebar = value => {
  return dispatch => dispatch({ type: CUSTOMIZER_COLLAPSE_SIDEBAR, value });
};

export const changeNavbarColor = color => {
  return dispatch => dispatch({ type: CUSTOMIZER_CHANGE_NAVBAR_COLOR, color });
};

export const changeNavbarType = style => {
  return dispatch => dispatch({ type: CUSTOMIZER_CHANGE_NAVBAR_TYPE, style });
};

export const changeFooterType = style => {
  return dispatch => dispatch({ type: CUSTOMIZER_CHANGE_FOOTER_TYPE, style });
};

export const changeMenuColor = style => {
  return dispatch => dispatch({ type: CUSTOMIZER_CHANGE_MENU_COLOR, style });
};

export const hideScrollToTop = value => {
  return dispatch => dispatch({ type: CUSTOMIZER_HIDE_SCROLL_TO_TOP, value });
};
