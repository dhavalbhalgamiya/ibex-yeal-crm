import React, { Suspense } from 'react';
import { connect } from 'react-redux';
import { Router, Switch, Route, Redirect } from 'react-router-dom';
import Spinner from '../components/@vuexy/spinner/Loading-spinner';
import { ContextLayout } from '../utility/context/Layout';

//Route without toolbar
const PublicRoute = ({
  isAuthenticated,
  fullLayout,
  permission,
  component: Component,
  ...rest
}) => (
  <Route
    {...rest}
    render={(props) => {
      return (
        <ContextLayout.Consumer>
          {(context) => {
            let LayoutTag =
              fullLayout === true
                ? context.fullLayout
                : context.state.activeLayout === 'verticle'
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
);

const mapStateToProps = (state) => {
  // const isAuthenticated = state.login.loginFlag;
  return {};
};

export default connect(mapStateToProps)(PublicRoute);
