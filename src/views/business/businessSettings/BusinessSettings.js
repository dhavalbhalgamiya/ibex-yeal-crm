import React from "react";
import { Card, CardBody, Row, Col, Form, Button } from "reactstrap";
import { connect } from "react-redux";
import moment from "moment";
import "flatpickr/dist/themes/material_blue.css";
import { Helmet } from "react-helmet";

import BusinessInfo from "./BusinessInfo";
import Contact from "./Contact";
import Address from "./Address";
import BusinessStatus from "./BusinessStatus";
import Team from "./Team";
import ChannelSetup from "./ChannelSetup";
import {
  updateSettingApi,
  accountApi,
  selectedAccounts
} from "../../../redux/actions/apiAction";

//constant
import { API_ROOT_IP } from "../../../constant/config";
import { BUSSINES_TYPES } from "../../../constant/choices";
import { toastr } from "react-redux-toastr";
import userImg from "../../../assets/img/portrait/small/avatar-s-9.jpg";
class BusinessSettings extends React.Component {
  componentDidMount() {}
  useD;
  state = {
    basicPicker: new Date(),
    dateTimePicker: new Date(),
    humanFriendly: new Date(),
    minMax: new Date(),
    disabledRange: new Date(),
    multipleDates: new Date(),
    rangePicker: new Date(),
    weekNum: new Date(),
    inlinePicker: new Date()
  };
  constructor(props) {
    super(props);

    this.state = {
      active: false,
      oneBusiness: {},
      buizGrpOptions: [],
      userOptions: [],
      allAccounts: [],
      adWardValue: {},
      bingValue: {},
      facebookValue: {},
      shopifyValue: {},
      analyticsValue: {},
      merchantValue: {},
      //api states
      accounts: [],
      address_line: "",
      address_line_2: "",
      city: "",
      country: "",
      email: "",
      first_name: "",
      group: null,
      image: "",
      image_small: "",
      last_name: "",
      leader: "",
      marketing_start_date: new Date(),
      mobile_phone: "",
      name: "",
      phone: "",
      primary_supporter: "",
      site_url: "",
      state: "",
      status: "",
      supporters: [],
      title: "",
      type: "",
      zip_code: ""
    };
  }

  componentDidMount = async () => {
    let userOptions = JSON.parse(localStorage.getItem("activeUsers")).map(i => {
      return {
        value: i._id,
        label: (
          <div className="input-with-image">
            <div className="img-wrapper" style={{}}>
              <img
                // ${API_ROOT_IP}/media/${user.image_small}
                src={`${API_ROOT_IP}/media/${i.image_small}`}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            {i.first_name ? `${i.first_name} ${i.last_name}` : i.email}
          </div>
        )
      };
    });
    let buizGrpOptions = JSON.parse(localStorage.getItem("businessGroup")).map(
      i => {
        return { value: i._id, label: i.name };
      }
    );
    // let oneBusiness = JSON.parse(localStorage.getItem("oneBusiness"));
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];
    let oneBusiness = this.props.allBusiness.filter(
      i => i._id === businessId
    )[0];
    this.setState({
      oneBusiness: oneBusiness,
      // oneBusiness: JSON.parse(localStorage.getItem("oneBusiness")),
      buizGrpOptions: buizGrpOptions,
      userOptions: userOptions
    });
    this.setState({
      accounts: [],
      address_line: oneBusiness.address_line,
      address_line_2: oneBusiness.address_line_2,
      city: oneBusiness.city,
      country: oneBusiness.country
        ? { value: oneBusiness.country, label: oneBusiness.country }
        : "",
      email: oneBusiness.email,
      first_name: oneBusiness.first_name,
      group: oneBusiness.group ? this.getBizGrp(oneBusiness.group) : null,
      image: oneBusiness.image
        ? `${API_ROOT_IP}/media/${oneBusiness.image}`
        : "",
      image_small: oneBusiness.image_small
        ? `${API_ROOT_IP}/media/${oneBusiness.image_small}`
        : "",
      last_name: oneBusiness.last_name,
      leader: oneBusiness.leader ? this.getLeader(oneBusiness.leader) : "",
      marketing_start_date: oneBusiness.marketing_start_date
        ? new Date(oneBusiness.marketing_start_date)
        : "",
      mobile_phone: oneBusiness.mobile_phone,
      name: oneBusiness.name,
      phone: oneBusiness.phone,
      primary_supporter: oneBusiness.primary_supporter
        ? this.getPrimarySupport(oneBusiness.primary_supporter)
        : "",
      site_url: oneBusiness.site_url,
      state: oneBusiness.state,
      status: oneBusiness.status,
      supporters: oneBusiness.supporters.length
        ? this.getSupporters(oneBusiness.supporters)
        : [],
      title: oneBusiness.title,
      type: oneBusiness.type ? this.getBizType(oneBusiness.type) : null,
      zip_code: oneBusiness.zip_code
    });
    let allAccounts = await accountApi();
    if (allAccounts) {
      this.setState({ allAccounts: allAccounts });
    }

    // this will be called when the selected business acoount changes.it will fetch the data of the selected account
    let accountSelected = await selectedAccounts();
    if (accountSelected) {
      for (let i = 0; i < accountSelected.length; i++) {
        if (accountSelected[i].type === "adwords") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              googleAdsUrl: accountSelected[i].configuration.googleAdsUrl
                ? accountSelected[i].configuration.googleAdsUrl
                : "",
              startDate: accountSelected[i].configuration.startDate
                ? accountSelected[i].configuration.startDate
                : null
            },
            id: accountSelected[i]._id,
            source: 1,
            type: "adwords"
          };
          this.setState({ adWardValue: val });
        }
        if (accountSelected[i].type === "bing") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              leadConversions: accountSelected[i].configuration.leadConversions
                ? accountSelected[i].configuration.leadConversions
                : [],
              purchaseConversions: accountSelected[i].configuration
                .purchaseConversions
                ? accountSelected[i].configuration.purchaseConversions
                : [],
              startDate: accountSelected[i].configuration.startDate
                ? accountSelected[i].configuration.startDate
                : ""
            },
            id: accountSelected[i]._id,
            source: 2,
            type: "bing"
          };
          this.setState({ bingValue: val });
        }

        if (accountSelected[i].type === "facebook") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              leadConversions: accountSelected[i].configuration.leadConversions
                ? accountSelected[i].configuration.leadConversions
                : [],
              purchaseConversions: accountSelected[i].configuration
                .purchaseConversions
                ? accountSelected[i].configuration.purchaseConversions
                : [],
              startDate: accountSelected[i].configuration.startDate
                ? accountSelected[i].configuration.startDate
                : ""
            },
            id: accountSelected[i]._id,
            source: 3,
            type: "facebook"
          };
          this.setState({ facebookValue: val });
        }

        if (accountSelected[i].type === "shopify") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              startDate: null
            },
            id: accountSelected[i]._id,
            source: 4,
            type: "shopify"
          };
          this.setState({ shopifyValue: val });
        }

        if (accountSelected[i].type === "analytics") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              startDate: null
            },
            id: accountSelected[i]._id,
            source: 5,
            type: "analytics"
          };
          this.setState({ analyticsValue: val });
        }

        if (accountSelected[i].type === "merchant") {
          let val = {
            value: accountSelected[i]._id,
            label: accountSelected[i].name,
            configuration: {
              startDate: null
            },
            id: accountSelected[i]._id,
            source: 6,
            type: "merchant"
          };
          this.setState({ merchantValue: val });
        }
      }
    }
  };

// this is used for getting business group of a seleeted account
  getBizGrp = id => {
    const businessGroup = JSON.parse(localStorage.getItem("businessGroup"));
    let i = businessGroup.findIndex(i => i._id === id);
    return {
      value: businessGroup[i]._id,
      label: businessGroup[i].name
    };
  };

// this is used to get business type of a selected account
  getBizType = value => {
    let i = BUSSINES_TYPES.findIndex(i => i.value === value);
    return { ...BUSSINES_TYPES[i] };
  };

// this is used to get account leaders of a selected account
  getLeader = id => {
    const selectedUser = JSON.parse(localStorage.getItem("activeUsers"))
      .filter(i => i._id === id)
      .map(i => {
        return {
          value: i._id,
          label: (
            <div className="input-with-image">
              <div className="img-wrapper" style={{}}>
                <img
                  // ${API_ROOT_IP}/media/${user.image_small}
                  src={`${API_ROOT_IP}/media/${i.image_small}`}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              {i.first_name ? `${i.first_name} ${i.last_name}` : i.email}
            </div>
          )
        };
      });
    return selectedUser[0];
  };

// this is used to get account primary supporter of a selected account
  getPrimarySupport = id => {
    const selectedUser = JSON.parse(localStorage.getItem("activeUsers"))
      .filter(i => i._id === id)
      .map(i => {
        return {
          value: i._id,
          label: (
            <div className="input-with-image">
              <div className="img-wrapper" style={{}}>
                <img
                  // ${API_ROOT_IP}/media/${user.image_small}
                  src={`${API_ROOT_IP}/media/${i.image_small}`}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              {i.first_name ? `${i.first_name} ${i.last_name}` : i.email}
            </div>
          )
        };
      });
    return selectedUser[0];
  };

// this is used to get account supporters of a selected account
  getSupporters = ids => {
    let selectedUsers = [];
    const selectedUser = JSON.parse(localStorage.getItem("activeUsers"));
    for (let i = 0; i < ids.length; i++) {
      let user = selectedUser
        .filter(j => j._id === ids[i])
        .map(i => {
          return {
            value: i._id,
            label: (
              <div className="input-with-image">
                <div className="img-wrapper" style={{}}>
                  <img
                    // ${API_ROOT_IP}/media/${user.image_small}
                    src={`${API_ROOT_IP}/media/${i.image_small}`}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                </div>
                {i.first_name ? `${i.first_name} ${i.last_name}` : i.email}
              </div>
            )
          };
        });
      selectedUsers.push(user[0]);
    }
    return selectedUsers;
  };

// this will set account business website when changed to state
  websiteChange = i => {
    this.setState({
      adWardValue: {
        ...this.state.adWardValue,
        configuration: {
          ...this.state.adWardValue.configuration,
          googleAdsUrl: i
        }
      }
    });
  };

// this will set account ad data when changed to state
  adDateChange = i => {
    this.setState({
      adWardValue: {
        ...this.state.adWardValue,
        configuration: {
          ...this.state.adWardValue.configuration,
          startDate: moment(new Date(i)).toISOString()
        }
      }
    });
  };

// this will set account bing data when changed to state
  bingDateChange = i => {
    this.setState({
      bingValue: {
        ...this.state.bingValue,
        configuration: {
          ...this.state.bingValue.configuration,
          startDate: moment(new Date(i)).toISOString()
        }
      }
    });
  };

// this will be called to set and save all the setting of 
  saveSetting = () => {
    if (!this.state.name) {
      toastr.error("Business Name is required");
      return false;
    }
    let account = [];
    if (Object.keys(this.state.adWardValue).length) {
      const { value, label, ...rest } = this.state.adWardValue;
      account.push({ ...rest });
    }
    if (Object.keys(this.state.bingValue).length) {
      const { value, label, ...rest } = this.state.bingValue;
      account.push({ ...rest });
    }
    if (Object.keys(this.state.facebookValue).length) {
      const { value, label, ...rest } = this.state.facebookValue;
      account.push({ ...rest });
    }
    if (Object.keys(this.state.shopifyValue).length) {
      const { value, label, ...rest } = this.state.shopifyValue;
      account.push({ ...rest });
    }
    if (Object.keys(this.state.analyticsValue).length) {
      const { value, label, ...rest } = this.state.analyticsValue;
      account.push({ ...rest });
    }
    if (Object.keys(this.state.merchantValue).length) {
      const { value, label, ...rest } = this.state.merchantValue;
      account.push({ ...rest });
    }
    this.setState({ accounts: account }, () => {
      let {
        active,
        buizGrpOptions,
        oneBusiness,
        userOptions,
        allAccounts,
        adWardValue,
        bingValue,
        facebookValue,
        shopifyValue,
        analyticsValue,
        merchantValue,
        ...rest
      } = this.state;
      this.props.updateSettingApi(rest);
    });
  };

  render() {
    const bsname = JSON.parse(localStorage.getItem("oneBusiness")).name;
    const { oneBusiness } = this.state;
    return Object.keys(oneBusiness).length ? (
      <div className="business-settings-page mb-1 md-mb-1">
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>Settings - {bsname} - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <Card className="mb-0">
          <CardBody className="px-md-0">
            <Form>
              <Row noGutters>
                <Col className="" sm="12" xl="4">
                  <div className="wrapper-block border-rht lft-blk small-border">
                    <BusinessInfo
                      buizGrpOptions={this.state.buizGrpOptions}
                      buizTypeOption={BUSSINES_TYPES}
                      businessTypeChange={i => this.setState({ type: i })}
                      type={this.state.type}
                      nameValue={this.state.name}
                      nameChange={i => this.setState({ name: i })}
                      webValue={this.state.site_url}
                      webChange={i => this.setState({ site_url: i })}
                      group={this.state.group}
                      groupChange={i => this.setState({ group: i })}
                      image={this.state.image}
                      imageChange={i => this.setState({ image: i })}
                      imageSmall={this.state.image_small}
                      imageSmallChange={i => this.setState({ image_small: i })}
                    />
                    <Contact
                      firstName={this.state.first_name}
                      firstNameChange={name =>
                        this.setState({ first_name: name })
                      }
                      lastName={this.state.last_name}
                      lastNameChange={name =>
                        this.setState({ last_name: name })
                      }
                      phone={this.state.phone}
                      phoneChange={phone =>
                        this.setState({
                          phone: phone
                        })
                      }
                      email={this.state.email}
                      emailChange={email => this.setState({ email: email })}
                    />
                    <Address
                      address1={this.state.address_line}
                      address2={this.state.address_line_2}
                      city={this.state.city}
                      state={this.state.state}
                      zipCode={this.state.zip_code}
                      country={this.state.country}
                      address1Change={i => this.setState({ address_line: i })}
                      address2Change={i => this.setState({ address_line_2: i })}
                      cityChange={i => this.setState({ city: i })}
                      stateChange={i => this.setState({ state: i })}
                      zipChange={i => this.setState({ zip_code: i })}
                      countryChange={i => this.setState({ country: i })}
                    />
                  </div>
                </Col>
                <Col sm="12" xl="8">
                  <div className="wrapper-block rht-blk">
                    <BusinessStatus
                      status={this.state.status}
                      statusChange={i => this.setState({ status: i })}
                      marketingDate={this.state.marketing_start_date}
                      dateChange={i =>
                        this.setState({ marketing_start_date: i })
                      }
                    />

                    <Team
                      userOptions={this.state.userOptions}
                      leader={this.state.leader}
                      leaderChange={i => this.setState({ leader: i })}
                      primarySupport={this.state.primary_supporter}
                      primarySupportChange={i =>
                        this.setState({
                          primary_supporter: i
                        })
                      }
                      supporters={this.state.supporters}
                      supportersChange={i => this.setState({ supporters: i })}
                    />

                    <ChannelSetup
                      allAccounts={this.state.allAccounts}
                      adWardChange={i => this.setState({ adWardValue: i })}
                      websiteChange={i => this.websiteChange(i)}
                      adWardDateChange={i => this.adDateChange(i)}
                      adWardValue={this.state.adWardValue}
                      merchantValue={this.state.merchantValue}
                      merchantChange={i => this.setState({ merchantValue: i })}
                      analyticsValue={this.state.analyticsValue}
                      analyticsChange={i =>
                        this.setState({ analyticsValue: i })
                      }
                      shopifyValue={this.state.shopifyValue}
                      shopifyChange={i => this.setState({ shopifyValue: i })}
                      facebookValue={this.state.facebookValue}
                      facebookChange={i => this.setState({ facebookValue: i })}
                      bingValue={this.state.bingValue}
                      bingChange={i => this.setState({ bingValue: i })}
                      bingDateChange={i => this.bingDateChange(i)}
                    />

                    <div className="text-right save-btn">
                      <Button.Ripple
                        className="btn-small"
                        color="primary"
                        onClick={() => this.saveSetting()}
                      >
                        SAVE
                      </Button.Ripple>
                    </div>
                  </div>
                </Col>
              </Row>
            </Form>
          </CardBody>
        </Card>
      </div>
    ) : null;
  }
}

const mapStateToProps = state => {
  const { oneBusiness, userOptions, allBusiness } = state.business;
  return { oneBusiness, userOptions, allBusiness };
};

export default connect(mapStateToProps, { updateSettingApi })(BusinessSettings);
