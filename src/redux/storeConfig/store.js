import { createStore, applyMiddleware, compose } from "redux";
import createDebounce from "redux-debounced";
import thunk from "redux-thunk";
import rootReducer from "../reducers/rootReducer";
import { persistStore } from "redux-persist";
import logger from "redux-logger";

const middlewares = [thunk, createDebounce()];
const loggers = [];

if (process.env.NODE_ENV === "development") {
  loggers.push(logger);
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
export const store = createStore(
  rootReducer,
  {},
  composeEnhancers(applyMiddleware(...middlewares))
);

export const persistor = persistStore(store);
export default { store, persistor };
