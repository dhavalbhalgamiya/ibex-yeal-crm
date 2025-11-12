import themeConfig from "../../../configs/themeConfig";
import {
  CUSTOMIZER_CHANGE_MODE,
  CUSTOMIZER_COLLAPSE_SIDEBAR,
  CUSTOMIZER_CHANGE_NAVBAR_COLOR,
  CUSTOMIZER_CHANGE_NAVBAR_TYPE,
  CUSTOMIZER_CHANGE_FOOTER_TYPE,
  CUSTOMIZER_CHANGE_MENU_COLOR,
  CUSTOMIZER_HIDE_SCROLL_TO_TOP
} from "../../storeConfig/type";

const customizerReducer = (state = themeConfig, action) => {
  switch (action.type) {
    case CUSTOMIZER_CHANGE_MODE:
      return { ...state, theme: action.mode };
    case CUSTOMIZER_COLLAPSE_SIDEBAR:
      return { ...state, sidebarCollapsed: action.value };
    case CUSTOMIZER_CHANGE_NAVBAR_COLOR:
      return { ...state, navbarColor: action.color };
    case CUSTOMIZER_CHANGE_NAVBAR_TYPE:
      return { ...state, navbarType: action.style };
    case CUSTOMIZER_CHANGE_FOOTER_TYPE:
      return { ...state, footerType: action.style };
    case CUSTOMIZER_CHANGE_MENU_COLOR:
      return { ...state, menuTheme: action.style };
    case CUSTOMIZER_HIDE_SCROLL_TO_TOP:
      return { ...state, hideScrollToTop: action.value };
    default:
      return state;
  }
};

export default customizerReducer;
