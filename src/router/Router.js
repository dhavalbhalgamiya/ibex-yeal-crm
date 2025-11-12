import React, { lazy } from "react";
import { Router, Switch } from "react-router-dom";
import { history } from "../history";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";
import PartialRoute from "./PartialRoute";
import { store } from "../redux/storeConfig/store";
import Helmet from "react-helmet";
// import Dashboard from "../views/business/dashboard";

const Dashboard = lazy(() => import("../views/business/dashboard"));
const tables = lazy(() => import("../views/tables/reactstrap/Tables"));
const ReactTables = lazy(() =>
  import("../views/tables/react-tables/ReactTables")
);
const Aggrid = lazy(() => import("../views/tables/aggrid/Aggrid"));
const mainTasks = lazy(() => import("../views/tasks/Tasks"));
const mainInvites = lazy(() => import("../views/invites/Invites"));
const mainSettings = lazy(() => import("../views/settings/Settings"));
const MerchantCenter = lazy(() => import("../views/business/merchantCenter"));

const SettingBridge = lazy(() =>
  import("../views/pages/app-pages/SettingBridge")
);
const Login = lazy(() => import("../views/auth/Login"));
const forgotPassword = lazy(() =>
  import("../views/pages/authentication/ForgotPassword")
);
const resetPassword = lazy(() =>
  import("../views/pages/authentication/ResetPassword")
);
const register = lazy(() =>
  import("../views/pages/authentication/register/Register")
);

//business
const details = lazy(() => import("../views/business/Details"));
const tasks = lazy(() => import("../views/business/Tasks"));
const Addtasks = lazy(() => import("../views/tasks/AddTasks_Global.js"));

const addtasks = lazy(() => import("../views/business/addTasks.js"));
const sqr = lazy(() => import("../views/business/sqr/Sqr"));
const notes = lazy(() => import("../views/business/Notes"));
const files = lazy(() => import("../views/business/files/Files"));
// const businessSettings = lazy(() =>
//   import("../views/pages/app-pages/Settings")
// );
const businessSettings = lazy(() =>
  import("../views/business/businessSettings/BusinessSettings")
);

const Chat = lazy(() => import("../views/pages/app-pages/Chat"));
const error404 = lazy(() => import("../components/Error/Error404"));

let businessId = store.getState().business.businessId;

class AppRouter extends React.Component {
  render() {
    return (
      // Set the directory path if you are deploying in sub-folder
      <Router history={history}>
        <Switch>
          <PublicRoute path="/login" component={Login} fullLayout />
          <PublicRoute path="/register" component={register} fullLayout />
          <PublicRoute
            path="/forgot-password"
            component={forgotPassword}
            fullLayout
          />
          <PublicRoute
            path="/reset-password"
            component={resetPassword}
            fullLayout
          />
          <PartialRoute exact path="/" component={Dashboard} />
          <PublicRoute path="/error404" component={error404} fullLayout />
          <PartialRoute exact path="/tasks" component={mainTasks} />
          <PartialRoute exact path="/tasks/add" component={Addtasks} />
          <PartialRoute exact path="/invites" component={mainInvites} />
          <PartialRoute exact path="/settings" component={mainSettings} />
          <PrivateRoute
            exact
            path={`/businesses/:id/details`}
            component={details}
          />
          <PrivateRoute
            exact
            path={`/businesses/:id/tasks`}
            component={tasks}
          />
          <PrivateRoute
            exact
            path={`/businesses/:id/tasks/add`}
            component={addtasks}
          />
          <PrivateRoute exact path={`/businesses/:id/sqr`} component={sqr} />
          <PrivateRoute
            exact
            path={`/businesses/:id/notes`}
            component={notes}
          />
          <PrivateRoute
            exact
            path={`/businesses/:id/files`}
            component={files}
          />
          <PrivateRoute
            exact
            path={`/businesses/:id/settings`}
            component={businessSettings}
          />
          <PrivateRoute
            exact
            path="/setting-bridge"
            component={SettingBridge}
          />
          <PrivateRoute
            exact
            path={`/businesses/:id/merchant`}
            component={MerchantCenter}
          />
          <PrivateRoute exact path="/dashboard" component={Dashboard} />
          <PrivateRoute exact path={`/businesses/:id/chat`} component={Chat} />
          <PrivateRoute exact path="/ag-grid" component={Aggrid} />
        </Switch>
      </Router>
    );
  }
}

export default AppRouter;
