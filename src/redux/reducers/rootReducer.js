import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import loaderReducer from "./loader/loaderReducer";
import chatReducer from "./chat/";
import customizer from "./customizer/";
import authReducer from "./auth/authReducer";
import navbar from "./navbar/Index";
import { reducer as toastrReducer } from "react-redux-toastr";
import businessReducer from "./business/businessReducer";
import sqrReducer from "./sqr/sqrReducer";
import accountsReducer from "./accounts/accountsReducer";
import fileReducer from "./business/fileReducer";
import {summaryReducer} from './summaryReducer'
import { merchantReducer } from './merchantReducer';
import { summariesReducer } from './summariesReducer';
import { userReducer } from './userReducer';

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["file", "business"]
};

const rootReducer = combineReducers({
  chatApp: chatReducer,
  customizer: customizer,
  navbar: navbar,
  auth: authReducer,
  business: businessReducer,
  toastr: toastrReducer,
  sqrReducer: sqrReducer,
  accountsReducer: accountsReducer,
  chatReducer: chatReducer,
  file: fileReducer,
  summaryReducer : summaryReducer,
  merchant:merchantReducer,
  dashboard:summariesReducer,
  users:userReducer,
  loader: loaderReducer
});

export default persistReducer(persistConfig, rootReducer);
