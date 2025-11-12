import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { Auth0Provider } from "./authServices/auth0/auth0Service";
import config from "./authServices/auth0/auth0Config.json";
// import { IntlProviderWrapper } from './utility/context/Internationalization';
import { Layout } from "./utility/context/Layout";
import * as serviceWorker from "./serviceWorker";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/storeConfig/store";
import ReduxToastr from "react-redux-toastr";
import Spinner from "./components/@vuexy/spinner/Fallback-spinner";
import "./index.scss";
import "./assets/scss/responsive.css";
import "../node_modules/react-redux-toastr/src/styles/index.scss";
import "./@fake-db";
import { setLoginFlag, setLoginUser, setAllBusiness } from "./redux/actions";
import { history } from "./history";
import { IntlProviderWrapper } from "./utility/context/Internationalization";
import { validateToken } from "./api/token";
import {
  fetchUser,
  businessGroupApi,
  businessApi,
  fetchUsersApi
} from "./redux/actions/apiAction";
const LazyApp = lazy(() => import("./App"));

// configureDatabase()

const jsx = (
  // <Auth0Provider
  //   domain={config.domain}
  //   client_id={config.clientId}
  //   redirect_uri={window.location.origin + process.env.REACT_APP_PUBLIC_PATH}
  // >
  <Provider store={store}>
    <Suspense fallback={<Spinner />}>
      <Layout>
        <IntlProviderWrapper>
          <PersistGate persistor={persistor}>
            <LazyApp />
          </PersistGate>
        </IntlProviderWrapper>
      </Layout>
    </Suspense>
    <ReduxToastr
      timeOut={2000}
      newestOnTop={false}
      preventDuplicates
      // position="top-right"
      transitionIn="fadeIn"
      transitionOut="fadeOut"
      progressBar
      closeOnToastrClick
    />
  </Provider>
  // </Auth0Provider>
);

let hasRendered = false;

const renderApp = async () => {
  // await fetch('/thing/stuck/in/cache', {method:'POST', credentials:'include'});
  if (!hasRendered) {
    ReactDOM.render(jsx, document.getElementById("root"));
    // registerServiceWorker();
    hasRendered = true;
  }
};
ReactDOM.render(<Spinner />, document.getElementById("root"));
serviceWorker.unregister();

const renderLogin = () => {
  store.dispatch(setLoginFlag(false));
  // localStorage.removeItem("ibex-yael-crm");
  // localStorage.removeItem("LOCAL_STORAGE_TOKEN");
  renderApp();
  if (
    window.location.pathname === "/" ||
    window.location.pathname === "/ibex-yael-crm/"
  ) {
    history.push("/login");
  }
};

async function tryLogin() {
  try {
    const login = localStorage.getItem("LOCAL_STORAGE_TOKEN");
    // const login = localStorage.getItem("ibex-yael-crm");
    if (login) {
      const loginObject = JSON.parse(login);
      let validToken = await validateToken(loginObject);
      if (!validToken) {
        throw Error;
      }
      let user = await fetchUser();
      if (!user.ok) {
        throw Error;
      }
      store.dispatch(setLoginUser(user.payload));
      localStorage.setItem("ibex-yael-crm", JSON.stringify(user.payload));
      store.dispatch(setLoginFlag(true));
      const businessGroup = await businessGroupApi();
      localStorage.setItem("businessGroup", JSON.stringify(businessGroup));
      const businessList = await businessApi();
      store.dispatch(setAllBusiness(businessList));
      const activeUsers = await store.dispatch(fetchUsersApi());
      localStorage.setItem("activeUsers", JSON.stringify(activeUsers));
      renderApp();
      if (
        window.location.pathname === "/" ||
        window.location.pathname === "/ibex-yael-crm/" ||
        window.location.pathname === "/ibex-yael-crm"
      ) {
        history.push("/");
      } else if (
        window.location.pathname === "/login" ||
        window.location.pathname === "/ibex-yael-crn/login"
      ) {
        store.dispatch(setLoginFlag(false));
        localStorage.removeItem("ibex-yael-crn");
      } else {
        // history.push(window.location.pathname);
      }
    } else {
      renderLogin();
    }
  } catch (e) {
    console.log("ERROR", e);
    renderLogin();
  }
}

tryLogin();

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
