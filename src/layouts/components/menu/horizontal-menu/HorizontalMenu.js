import React from "react";
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  Input
} from "reactstrap";
import * as Icon from "react-feather";
import classnames from "classnames";
import { ChevronDown, ChevronRight, Disc, X, Circle } from "react-feather";
import { Link, NavLink } from "react-router-dom";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import Select from "react-select";
import { history } from "../../../../history";
import NavbarUser from "./../../navbar/NavbarUser";
import navigationConfig from "../../../../configs/horizontalMenuConfig";
// import Debounce from '../../../utility/debounce/Debounce';
import AppLogo from "../../../../assets/img/logo/Logo-White-PNG.png";
//image import
import userImg from "../../../../assets/img/portrait/small/avatar-s-1.jpg";

import Logo from "../../../../assets/img/logo-1.svg";
// import Logo from "../../../../assets/img/logo/Logo-White-small.png";
// const [isActiveMainMenu, setActiveMainMenu] = useState("true");
import { store } from "../../../../redux/storeConfig/store";
import { API_ROOT_IP } from "../../../../constant/config";
import {
  setBusinessId,
  setOneBusiness,
  setFiles
} from "../../../../redux/actions";

let businessId = store.getState().business.businessId;
let business = store.getState().business;
// let { name, image_small } = JSON.parse(localStorage.getItem("oneBusiness"));

class HorizontalSidebar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeParents: [],
      openDropdown: [],
      dropdownHeight: "auto",
      itemHover: null,
      parentHover: null,
      activeChildUrl: null,
      prevScrollPos: 0,
      menuvisible: true,
      isActiveMainMenu: true,
      Burgerclass: false,
      toggleBusiness: false,
      oneBusiness: {},
      businessOptions: [],
      selectedBusiness: []
    };
    this.activeFlag = false;
    this.parentItems = [];
    this.activeParentItems = [];

    this.redirectUnauthorized = () => {
      history.push("misc/not-authorized");
    };
  }

  handleToggleMainMenu = () => {
    this.setState.setActiveMainMenu = !this.state.isActiveMainMenu;
  };
  componentDidMount() {
    window.addEventListener("scroll", this.handleScroll, true);
  }
  componentWillUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  }

  handleScroll = () => {
    const currentScrollPos = window.pageYOffset;

    if (
      (this.state.prevScrollPos > currentScrollPos &&
        this.state.prevScrollPos - currentScrollPos > 70) ||
      currentScrollPos < 10
    ) {
      this.setState({ menuvisible: true });
    } else {
      this.setState({ menuvisible: false });
    }
    this.setState({ prevScrollPos: currentScrollPos });

    // setTimout(() => {

    // },100)
  };

  openDropdown = id => {
    let arr = this.state.openDropdown;
    if (!arr.includes(id)) arr.push(id);
    this.setState({
      openDropdown: arr
    });
  };

  closeDropdown = id => {
    let arr = this.state.openDropdown;
    arr.splice(arr.indexOf(id), 1);
    this.setState({
      openDropdown: arr
    });
  };

  handleItemHover = id => {
    this.setState({
      itemHover: id
    });
  };

  handleParentHover = id => {
    this.setState({
      parentHover: id
    });
  };

  componentDidMount() {
    this.handleActiveParent(this.activeParentItems);
    window.addEventListener("scroll", this.handleScroll, true);
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];
    let oneBusiness = this.props.allBusiness.filter(
      i => i._id === businessId
    )[0];
    if (oneBusiness === undefined) {
      history.push("/error404");
    }
    let selectedBusiness = {
      value: oneBusiness,
      label: (
        <div className="input-with-image">
           <span className="align-middle mb-0 h5 text-white" style={{overflow: 'hidden',textOverflow:'ellipsis'}}>{oneBusiness.name}</span>
          <div className="img-wrapper" style={{}}>
         
            <img
              // ${API_ROOT_IP}/media/${user.image_small}
              src={`${API_ROOT_IP}/media/${oneBusiness.image_small}`}
              onError={e => {
                e.target.onError = null;
                e.target.src = userImg;
              }}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      )
    };
    this.setState({
      oneBusiness: oneBusiness,
      selectedBusiness: selectedBusiness
    });
    let businessOptions = this.props.allBusiness.map((itm, idx) => {
      if (itm) {
        return {
          value: itm,
          label: (
            <div className="input-with-image">
              <span className="align-middle mb-0 h5">{itm.name}</span>
              <div className="img-wrapper" style={{}}>
                <img
                  // ${API_ROOT_IP}/media/${user.image_small}
                  src={`${API_ROOT_IP}/media/${itm.image_small}`}
                  onError={e => {
                    e.target.onError = null;
                    e.target.src = userImg;
                  }}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              
            </div>
          )
        };
      }
    });
    this.setState({ businessOptions: businessOptions });
  }

  componentDidUpdate(prevProps) {
    if (this.props.activePath !== prevProps.activePath) {
      this.setState({ openDropdown: [], parentHover: null });
      this.handleActiveParent(this.activeParentItems);
    }
  }

  updateParentItems = (id, mainParent = false) => {
    if (mainParent === true) {
      this.parentItems = [];
    }
    if (!this.parentItems.includes(id)) {
      this.parentItems.push(id);
    }
    if (this.activeFlag === true) {
      this.activeParentItems = this.parentItems;
      this.parentItems = [];
      this.activeFlag = false;
    }
  };

  handleActiveParent = arr => {
    this.setState({
      activeParents: arr
    });
    this.activeFlag = false;
  };

  renderSubMenu = (submenu, id) => {
    return (
      <DropdownMenu
        tag="ul"
        className="mt-50"
        onMouseEnter={e => e.preventDefault()}
        modifiers={{
          setMaxHeight: {
            enabled: true,
            fn: data => {
              let pageHeight = window.innerHeight,
                ddTop = data.instance.reference.getBoundingClientRect().top,
                ddHeight = data.popper.height,
                maxHeight,
                stylesObj;

              if (pageHeight - ddTop - ddHeight - 28 < 1) {
                maxHeight = pageHeight - ddTop - 25;
                stylesObj = {
                  maxHeight: maxHeight,
                  overflowY: "auto"
                };
              }

              return {
                ...data,

                styles: {
                  ...stylesObj
                }
              };
            }
          }
        }}
      >
        {submenu.map(child => {
          const CustomAnchorTag = child.type === "external-link" ? `a` : Link;
          if (child.navLink && child.navLink === this.props.activePath) {
            this.activeFlag = true;
            this.updateParentItems(id);
          }

          let renderChildItems = (
            <React.Fragment key={child.id}>
              <li
                className={classnames({
                  active: this.state.activeParents.includes(child.id)
                })}
              >
                <DropdownItem
                  className={classnames("w-100", {
                    hover: this.state.itemHover === child.id,
                    "has-sub": child.children,
                    active:
                      (child.parentOf &&
                        child.parentOf.includes(this.props.activePath)) ||
                      (child.navLink &&
                        child.navLink === this.props.activePath),
                    "has-active-child": this.state.openDropdown.includes(
                      child.id
                    ),
                    disabled: child.disabled
                  })}
                  tag={child.navLink ? CustomAnchorTag : "div"}
                  to={
                    child.filterBase
                      ? child.filterBase
                      : child.navLink && child.type === "item"
                      ? child.navLink
                      : "#"
                  }
                  href={
                    child.type === "external-link" ? child.navLink : undefined
                  }
                  target={child.newTab ? "_blank" : undefined}
                  onMouseEnter={() => this.handleItemHover(child.id)}
                  onMouseLeave={() => this.handleItemHover(null)}
                >
                  {child.children ? (
                    <Dropdown
                      className={classnames("sub-menu w-100", {})}
                      isOpen={this.state.openDropdown.includes(child.id)}
                      direction={this.state.openLeft ? "left" : "right"}
                      toggle={() => true}
                      onMouseEnter={() => this.openDropdown(child.id)}
                      onMouseLeave={() => this.closeDropdown(child.id)}
                    >
                      <DropdownToggle
                        className="d-flex justify-content-between align-items-center item-content"
                        tag={"div"}
                        onClick={() => this.closeDropdown(child.id)}
                      >
                        <div className="dropdown-toggle-sub text-truncate">
                          <span className="menu-icon align-bottom mr-1">
                            {child.icon}
                          </span>
                          <FormattedMessage
                            className="menu-title align-middle"
                            id={child.title}
                          />
                        </div>
                        <ChevronRight
                          className="has-sub-arrow align-middle ml-50"
                          size={15}
                        />
                      </DropdownToggle>
                      {child.children
                        ? this.renderSubMenu(child.children, child.id)
                        : null}
                    </Dropdown>
                  ) : (
                    <div className="item-content">
                      <span className="menu-icon align-top mr-1">
                        {child.icon}
                      </span>
                      <span className="menu-title align-middle">
                        <FormattedMessage id={child.title} />
                      </span>
                    </div>
                  )}
                </DropdownItem>
              </li>
            </React.Fragment>
          );

          if (
            child.type === "external-link" ||
            (child.type === "item" &&
              child.permissions &&
              child.permissions.includes(this.props.currentUser)) ||
            child.type === "dropdown" ||
            child.permissions === undefined
          ) {
            return renderChildItems;
          } else if (
            child.navLink === this.props.activePath &&
            !child.permissions.includes(this.props.currentUser)
          ) {
            return this.redirectUnauthorized();
          } else {
            return null;
          }
        })}
      </DropdownMenu>
    );
  };

  navLink = link => {
    // let id = window.location.pathname.split("/businesses/")[1].split("/")[0];
    if (link.includes(":id/")) {
      let freshLink = link.replace(":id", businessId);
      return freshLink;
    } else {
      return link;
    }
  };

  renderDropdown = arr => {
    return arr.map(item => {
      if (
        item.type === "item" &&
        item.navLink &&
        item.navLink === this.props.activePath
      ) {
        this.activeFlag = true;
        this.updateParentItems(item.id, true);
      }
      const CustomAnchorTag = item.type === "external-link" ? `a` : Link;
      return (
        <li
          className={classnames("nav-item", {
            active: this.state.activeParents.includes(item.id),
            hover: this.state.parentHover === item.id
          })}
          key={item.id}
          ref={el => (this.menuDrodpown = el)}
        >
          <div
            className={classnames("nav-item-wrapper cursor-pointer", {
              "single-item": item.type === "item"
            })}
            onMouseEnter={() => {
              this.openDropdown(item.id);
              this.handleParentHover(item.id);
            }}
            onMouseLeave={() => {
              this.closeDropdown(item.id);
              this.handleParentHover(null);
            }}
          >
            {item.children ? (
              <Dropdown
                isOpen={this.state.openDropdown.includes(item.id)}
                className="nav-link"
                toggle={() => this.openDropdown(item.id)}
              >
                <DropdownToggle className="d-flex align-items-center" tag="div">
                  <div className="dropdown-text">
                    <span className="menu-icon align-middle mr-75">
                      {item.icon}
                    </span>
                    <span className="menu-title align-middle">
                      <FormattedMessage
                        className="menu-title align-middle"
                        id={item.title}
                      />
                    </span>
                  </div>
                  <ChevronDown className="ml-50 align-bottom" size={15} />
                </DropdownToggle>

                {this.updateParentItems(item.id, true)}
                {item.children
                  ? this.renderSubMenu(item.children, item.id)
                  : null}
              </Dropdown>
            ) : (
              <CustomAnchorTag
                className={classnames({
                  "nav-link": item.type === "item",
                  active: this.state.activeParents.includes(item.id),
                  hover: this.state.parentHover === item.id
                })}
                to={
                  item.filterBase
                    ? item.filterBase
                    : item.navLink && item.type === "item"
                    ? item.navLink.includes(":id")
                      ? item.navLink.replace(":id", this.props.businessId)
                      : item.navLink
                    : "#"
                }
                href={item.type === "external-link" ? item.navLink : undefined}
                target={item.newTab ? "_blank" : undefined}
              >
                <span className="menu-icon align-middle mr-75">
                  {item.icon}
                </span>
                <span className="menu-title align-middle">
                  <FormattedMessage
                    className="menu-title align-middle"
                    id={item.title}
                  />
                </span>
              </CustomAnchorTag>
            )}
          </div>
        </li>
      );
    });
  };

  businessList = this.props.allBusiness.map((itm, idx) => {
    if (itm) {
      return (
        <DropdownItem
          key={itm._id}
          tag="a"
          href="#"
          onClick={() => this.businessClicked(itm)}
        >
          <div className="input-with-image">
            <div className="img-wrapper" style={{}}>
              <img
                // ${API_ROOT_IP}/media/${user.image_small}
                src={`${API_ROOT_IP}/media/${itm.image_small}`}
                onError={e => {
                  e.target.onError = null;
                  e.target.src = userImg;
                }}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <span className="align-middle">{itm.name}</span>
          </div>
          {/* <Icon.User size={14} className="mr-50" /> */}
        </DropdownItem>
      );
    }
  });

  businessClicked = itm => {
    let params = window.location.pathname.split("/");
    let endRoute = params[params.length - 1];
    let id = itm._id;
    // // data = e.data;
    this.props.setBusinessId(id);
    localStorage.setItem("oneBusiness", JSON.stringify(itm));
    this.props.setOneBusiness(itm);
    this.props.setFiles(itm.attachments);
    history.push(`/businesses/${id}/${endRoute}`);
  };

  render() {
    let {
      toggleSidebarMenu,
      activeTheme,
      collapsed,
      toggle,
      sidebarVisibility,
      menuShadow
    } = this.props;
   
    const customStyles = {
      control: () => ({
        // none of react-select's styles are passed to <Control />
        width: 200,
        overflow: 'hidden',
        textOverflow:'ellipsis'
      }),
      menu: base => ({ ...base,minWidth:'250px',right:'0px',left:'auto' })
    }
    return (
      <div>
        <div className="horizontal-menu-wrapper">
          <div
            className={classnames(
              "header-navbar navbar-expand-sm navbar navbar-horizontal navbar-shadow",
              {
                "navbar-static": this.props.navbarType === "static",
                "fixed-top": this.props.navbarType === "sticky",
                "floating-nav":
                  this.props.navbarType === "floating" ||
                  !["static", "sticky", "floating"].includes(
                    this.props.navbarType
                  )
              }
            )}
          >
            <div className="navbar-container main-menu-content d-flex align-items-center">
              <a className="main-logo" onClick={() => this.props.onlogoClick()}>
                <img src={Logo} alt="logo" className="img-fluid w-100" />
              </a>
              <ul
                className={`nav navbar-nav collapse-sm ${
                  this.state.Burgerclass === true ? "show " : "hide"
                }`}
                id="main-menu-navigation"
              >
                {this.renderDropdown(navigationConfig)}
              </ul>
              <div className="userName ml-auto d-flex align-items-center 13212">
                {/*  */}
                <div
                  className="dropdown-user nav-item"
                  style={{ width: "200px" }}
                >
                  <Select
                    onChange={e => {
                      this.setState({ selectedBusiness: e });
                      this.businessClicked(e.value);
                    }}
                    // menuPortalTarget={document.body}
                    styles={customStyles}
                    components={{
                      dropdownIndicator: () => undefined
                    }}
                    options={this.state.businessOptions}
                    isClearable={false}
                    value={this.state.selectedBusiness}
                   
                  />
                </div>

                {/* <UncontrolledDropdown
                  tag="div"
                  className="dropdown-user nav-item"
                >
                  <DropdownToggle
                    tag="a"
                    className="nav-link dropdown-user-link  d-flex align-items-center user-inner-drp pr-0"
                  >
                    <span className=" mr-2 business-name">
                      {JSON.parse(localStorage.getItem("oneBusiness"))
                        ? this.state.oneBusiness.name
                        : ""}
                    </span>
                    <img
                      src={
                        JSON.parse(localStorage.getItem("oneBusiness"))
                          ? JSON.parse(localStorage.getItem("oneBusiness"))
                              .image_small
                            ? `${API_ROOT_IP}/media/${this.state.oneBusiness.image_small}`
                            : userImg
                          : userImg
                      }
                      onError={e => {
                        e.target.onError = null;
                        e.target.src = userImg;
                      }}
                      className="rounded mr-0"
                      alt="img"
                    />
                  </DropdownToggle>

                  <DropdownMenu
                    right
                    style={{ maxHeight: "250px", overflowY: "auto" }}
                  >
                    {this.businessList}

                    <DropdownItem divider />
                  </DropdownMenu>
                </UncontrolledDropdown> */}

                <Icon.Menu
                  className="ml-2 burger-menu  "
                  onClick={() => {
                    this.setState({ Burgerclass: !this.state.Burgerclass });
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
const mapStateToProps = state => {
  return {
    currentUser: state.auth.userRole,
    businessId: state.business.businessId,
    allBusiness: state.business.allBusiness
  };
};
export default connect(mapStateToProps, {
  setBusinessId,
  setOneBusiness,
  setFiles
})(HorizontalSidebar);
