import React, { useState, useEffect } from "react";
import { Navbar } from "reactstrap";
import { connect } from "react-redux";
import classnames from "classnames";
import { useAuth0 } from "../../../authServices/auth0/auth0Service";
import {
  logoutWithJWT,
  logoutWithFirebase
} from "../../../redux/actions/auth/loginActions";
import NavbarBookmarks from "./NavbarBookmarks";
import NavbarUser from "./NavbarUser";
import userImg from "../../../assets/img/portrait/small/avatar-s-11.jpg";
import { NavLink } from "react-router-dom";
import Debounce from "../../../utility/debounce/Debounce";
//image import
import Logo from "../../../assets/img/logo/main-nav-logo.svg";
import icon1 from "../../../assets/img/icons/check-square.png";
import icon2 from "../../../assets/img/icons/grid.png";
import icon3 from "../../../assets/img/icons/send.png";
import icon4 from "../../../assets/img/icons/settings.png";
import { ComonIcons } from "../../../contents/commonIcons";
const UserName = props => {
  let username = "";
  if (props.userdata !== undefined) {
    username = props.userdata.name;
  } else if (props.user.login.values !== undefined) {
    username = props.user.login.values.name;
    if (
      props.user.login.values.loggedInWith !== undefined &&
      props.user.login.values.loggedInWith === "jwt"
    ) {
      username = props.user.login.values.loggedInUser.name;
    }
  } else {
    username = "John Doe";
  }

  return username;
};
const ThemeNavbar = props => {
  // const { user } = useAuth0()
  const colorsArr = ["primary", "danger", "success", "info", "warning", "dark"];
  const navbarTypes = ["floating", "static", "sticky", "hidden"];

  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleScroll = Debounce(() => {
    const currentScrollPos = window.pageYOffset;

    setVisible(
      (prevScrollPos > currentScrollPos &&
        prevScrollPos - currentScrollPos > 70) ||
        currentScrollPos < 10
    );

    setPrevScrollPos(currentScrollPos);
  }, 100);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos, visible, handleScroll]);

  const [isActiveMainMenu, setActiveMainMenu] = useState("true");
  const handleToggleMainMenu = () => {
    setActiveMainMenu(!isActiveMainMenu);
  };
  return (
    <React.Fragment>
      <div
        className={`main-menu-wrapper ${isActiveMainMenu ? "menu-active" : ""}`}
      >
        {/* <a className="main-logo" onClick={handleToggleMainMenu}>
          <img src={Logo} alt="logo" />
        </a> */}
        <div className="content-overlay" />

        <Navbar
          className={classnames(
            "header-navbar navbar-expand-lg navbar navbar-with-menu navbar-shadow app-navbar",
            {
              "navbar-light":
                props.navbarColor === "default" ||
                !colorsArr.includes(props.navbarColor),
              "navbar-dark": colorsArr.includes(props.navbarColor),
              "bg-primary":
                props.navbarColor === "primary" &&
                props.navbarType !== "static",
              "bg-danger":
                props.navbarColor === "danger" && props.navbarType !== "static",
              "bg-success":
                props.navbarColor === "success" &&
                props.navbarType !== "static",
              "bg-info":
                props.navbarColor === "info" && props.navbarType !== "static",
              "bg-warning":
                props.navbarColor === "warning" &&
                props.navbarType !== "static",
              "bg-dark":
                props.navbarColor === "dark" && props.navbarType !== "static",
              "d-none": props.navbarType === "hidden" && !props.horizontal,
              "floating-nav":
                (props.navbarType === "floating" && !props.horizontal) ||
                (!navbarTypes.includes(props.navbarType) && !props.horizontal),
              "navbar-static-top":
                props.navbarType === "static" && !props.horizontal,
              // "fixed-top": props.navbarType === "sticky" || props.horizontal,
              scrolling: props.horizontal && props.scrolling
            },
            `${props.mb}`
          )}
        >
          <div className="navbar-wrapper">
            <div className="navbar-container content d-flex align-items-center">
              <a className="main-logo main-navbar-logo">
                <img src="https://ibex-dev.yaelconsulting.com/img/logo-min.jpg" alt="logo" className="img-fluid w-100" />
              </a>
              <div
                className="navbar-collapse d-flex justify-content-between align-items-center"
                id="navbar-mobile"
              >
                <ul className="navbar-nav mr-auto pl-0">
                  <li className="nav-item">
                    <NavLink exact to="/" className="nav-link">
                      <div className="icon-wrapper">{ComonIcons.Dashboard}</div>
                      <div className="link-text">Dashboard</div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink exact to="/tasks" className="nav-link">
                      <div className="icon-wrapper">{ComonIcons.Tasks}</div>
                      <div className="link-text">Tasks</div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink exact to="/invites" className="nav-link">
                      <div className="icon-wrapper">{ComonIcons.Invites}</div>
                      <div className="link-text">Invites</div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink exact to="/settings" className="nav-link">
                      <div className="icon-wrapper">{ComonIcons.Setting}</div>
                      <div className="link-text">Settings</div>
                    </NavLink>
                  </li>
                </ul>
                <NavbarUser />
              </div>
            </div>
          </div>
        </Navbar>
      </div>
    </React.Fragment>
  );
};

const mapStateToProps = state => {
  return {
    user: state.auth
  };
};

export default connect(mapStateToProps, {
  logoutWithJWT,
  logoutWithFirebase,
  useAuth0
})(ThemeNavbar);
