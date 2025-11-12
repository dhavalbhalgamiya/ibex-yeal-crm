import React, { Suspense } from "react";
import { connect } from "react-redux";
import { Route, Redirect } from "react-router-dom";
import Spinner from "../components/@vuexy/spinner/Loading-spinner";
import { ContextLayout } from "../utility/context/Layout";

// Main Layout
const PrivateRoute = ({
  isAuthenticated,
  fullLayout,
  permission,
  component: Component,
  ...rest
}) => (
  <Route
    {...rest}
    component={props =>
      isAuthenticated ? (
        <Route
          {...rest}
          render={props => {
            return (
              <ContextLayout.Consumer>
                {context => {
                  let LayoutTag =
                    fullLayout === true
                      ? context.fullLayout
                      : context.state.activeLayout === "vertical"
                      ? context.horizontalLayout
                      : context.VerticalLayout;
                  return (
                    <LayoutTag
                      {...props}
                      // permission={props.user}
                    >
                      <Suspense fallback={<Spinner />}>
                        <Component {...props} />
                      </Suspense>
                    </LayoutTag>
                  );
                }}
              </ContextLayout.Consumer>
            );
          }}
        />
      ) : (
        <Redirect to="/login" />
      )
    }
  />
);

const mapStateToProps = state => {
  const isAuthenticated = state.auth.loginFlag;
  return { isAuthenticated };
};

export default connect(mapStateToProps)(PrivateRoute);
