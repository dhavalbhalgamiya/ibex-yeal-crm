import React, { useState, useAutoCallback } from "react";
import {
  Card,
  CardBody,
  Col,
  Row,
  Table,
  FormGroup,
  Input,
  Label,
  Progress,
  Modal,
  ModalBody,
  ModalHeader,
  ModalFooter,
  Button,
  Popover,
  PopoverHeader,
  PopoverBody,
  ButtonGroup,
  UncontrolledTooltip,
  TabContent,
  TabPane,
  Nav,
  NavItem,
  NavLink,
  CardText,
  CardTitle
} from "reactstrap";
// import Detailspopover from "../../components/Dashboard/ScorePopover";
import Detailspopover from "./Detailspopover";

import CampaignModal from "../../components/Dashboard/CampaignModal";
import ChannelBudget from "../../components/Dashboard/ChannelBudget";

import { confirm } from "../../redux/actions/apiAction/dashBoardApi";

// import { useAutoCallback } from 'hooks.macro';
import ReactTooltip from "react-tooltip";
import { fetchData } from "../../api/methods/SQRMethods";
import { SYNC } from "../../constant/endPoints";

import { API_ROOT_IP } from "../../constant/config";

import { getBusinessAdwordsAndDeviceReport } from "../../api/apiService/methods/index";
import getAccounts from "../../api/apiService/methods/getAccounts";
// import getSyncs from '../../redux/actions/apiAction/sqrApi'

// import DeviceReportDownloader from './DeviceReportDownloader'

import classnames from "classnames";
//import Moment from 'react-moment';
import Toggle from "react-toggle";
import Checkbox from "../../components/@vuexy/checkbox/CheckboxesVuexy";
import googleMerchantIco from "../../assets/img/logo/grid-logo/google-merchant-center.svg";
import { connect } from "react-redux";
import { getSummariesDetailApi } from "../../redux/actions/apiAction/summariesApi";
import Select from "react-select";
import { ComonIcons } from "../../contents/commonIcons";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Check,
  Trash,
  Trash2,
  AlertTriangle,
  Square,
  ArrowDown,
  ArrowRight,
  RefreshCcw
} from "react-feather";
import BusinessName_clm from "./businessName_clm2";
import Value_round_column2 from "./dashboard_table_component/Value_round_column2";
import { Helmet } from "react-helmet";
import ReactApexChart from "react-apexcharts";
import Plus_drp from "../../views/business/dashbord_components/plus_drp";
import { Link } from "react-router-dom";
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";
import SwitchBasic from "../forms/form-elements/switch/SwitchBasic";
import CalendarHeader from "../business/calendar_component/day_header";
import CalendarDayBlock from "./calendar_component/day_block";
import "react-toggle/style.css";
import "../../assets/scss/plugins/forms/switch/react-toggle.scss";
import DeviceReportDownloader from "./DeviceReportDownloader";
import AdwordsReportDownloader from "./AdwordsReportDownloader";
import facebookadsIco from "../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../assets/img/svg/bing.svg";
import adwordsIco from "../../assets/img/logo/grid-logo/adwords.png";
// import {detailApi} from '../../redux/actions/apiAction'
// import { Link } from "react-router-dom";
import { history } from "../../history";
import { progressColor } from "../../constant/dashboardConstant";

const campeignoptionsMt = [
  { value: "default", label: "Default" },
  { value: "costpersale", label: "Cost Per Sale" },
  { value: "costperlead", label: "Cost Per Lead" }
];

const optionsManager = [
  {
    value: 1,
    label: (
      <div className="input-with-image">
        <div className="img-wrapper" style={{}}>
          <img
            // ${API_ROOT_IP}/media/${user.image_small}
            src={userImg}
            alt="1233"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    )
  }
];

const goaloptions = [
  { value: "Value/Spend", label: "Value/Spend" },
  { value: "costperlead", label: "Cost Per Lead" },
  { value: "costpersale", label: "Cost Per Ssale" }
];

// let adcount = 0;

class Details extends React.Component {
  // componentDidMount() {
  //   document.title('Details - 3iD Management - IBEX')
  // }
  constructor(props) {
    super(props);
    this.childValue = React.createRef();
  }

  state = {
    responsiveadext: {},
    extensionsMissing: "",
    extensionsTotal: "",
    loading: false,
    selectedDate: new Date().getMonth() + 1 + "-" + new Date().getFullYear(),
    campeignoptions: null,
    businessList: [],
    model_ids: [],
    businessId: "",
    accountId: "",
    accountType: "",
    campaignId: "",
    activeTab: "1",
    itemId: "",
    selectedOption: null,
    goalselectedOption: null,
    campeignoptions: null,
    series: [],
    modal: false,
    clmodal: false,
    plusmodal: false,
    popoverOpen: false,
    popoverOpen01: false,
    popoverOpen02: false,
    popoverOpen03: false,
    popOverItem01: {},
    popOverItem02: {},
    popOverItem03: {},
    adsyncdata: "",
    metricssyncdata: "",
    extensionsyncdata: "",
    itemId3: "",
    itemId2: "",
    itemId1: "",
    adcount: 0,
    chevrondat: false,
    chevrondat: false,
    options: {
      chart: {
        height: 110,
        type: "radialBar"
      },
      colors: ["#7360ff"],
      plotOptions: {
        radialBar: {
          hollow: {
            size: "38%",
            imageWidth: 30,
            imageHeight: 30
          },
          dataLabels: {
            showOn: "always",
            name: {
              offsetY: -8,
              show: false,
              color: "#434343",
              fontSize: "10px"
            },
            value: {
              show: true,
              fontSize: "12px",
              color: "#434343",
              offsetY: 4
            }
          }
        }
      },
      formatter: function (val, opts) {
        return val;
      },
      labels: ["data"]
    },
    options2: {
      chart: {
        height: 110,
        type: "radialBar"
      },
      colors: ["#7360ff"],
      plotOptions: {
        radialBar: {
          hollow: {
            size: "35%",
            imageWidth: 30,
            imageHeight: 30
          },
          dataLabels: {
            showOn: "always",
            name: {
              offsetY: -8,
              show: false,
              color: "#434343",
              fontSize: "10px"
            },
            value: {
              show: true,
              fontSize: "12px",
              offsetY: 4,
              fontWeight: "700",
              color: "#434343"
            }
          }
        }
      },
      formatter: function (val, opts) {
        return val;
      },
      labels: ["data"]
    }
  };

  getActionIcon = model_type => {
    if (model_type === "business") {
      return ComonIcons.edit_lt;
    }
    if (model_type === "Account") {
      return ComonIcons.plus_with_cover;
    }
    if (model_type === "CampaignGroup") {
      return ComonIcons.edit_lt;
    }
  };

  getchannelValue = () => {
    if (this.state.accountType === "bing") {
      return 11;
    }
    if (this.state.accountType === "adwords") {
      return 2;
    }
    if (this.state.accountType === "facebook") {
      return 24;
    }
  };

  getSocialIcon = type => {
    if (type === "bing") {
      return bingadsIco;
    }
    if (type === "adwords") {
      return adwordsIco;
    }
    if (type === "facebook") {
      return facebookadsIco;
    }
  };

  actionClicked = (model_type, model) => {
    if (model_type === "business") {
      this.setState({ businessId: model._id });
      return this.toggle();
    }
    if (model_type === "Account") {
      this.setState({
        accountId: model._id,
        accountType: model.type,
        edit: false
      });
      return this.plustoggle();
    }
    if (model_type === "CampaignGroup") {
      this.setState({
        edit: true,
        accountId: model.account,
        accountType: model.type,
        campaignId: model._id
      });
      return this.plustoggle();
    }
  };

  // state = {
  //   selectedOption: null,
  //   goalselectedOption: null,
  //   campeignoptions:null,
  //   series: [70],
  //   series2: [71],
  //   modal:false,
  //   clmodal:false,
  //   plusmodal:false,
  //   popoverOpen:false,
  //   token:'',
  //   order:'ascend',
  //   options: {
  //     chart: {
  //       height: 110,
  //       type: "radialBar",
  //     },
  //     colors: ["#7360FF"],
  //     plotOptions: {
  //       radialBar: {
  //         hollow: {
  //           size: "35%",
  //           imageWidth: 30,
  //           imageHeight: 30,
  //         },
  //         dataLabels: {
  //           showOn: "always",
  //           name: {
  //             offsetY: -8,
  //             show: false,
  //             color: "#434343",
  //             fontSize: "10px",
  //           },
  //           value: {
  //             show: true,
  //             fontSize: '10px',
  //             offsetY: 3,
  //           },
  //           formatter: function (val, opts) {
  //             return val
  //         },
  //         },
  //       },
  //     },
  //     labels: ['data'],
  //   },
  // };

  summriesApi = async date => {
    var today = new Date();
    var month = today.getMonth(); // Returns 9
    var year = today.getFullYear();
    var par = `${month + 1}-${year}`;
    let params = {};
    params.q = {};
    params.q.month = date;

    let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];
    this.props.getSummariesDetailApi(token, params, businessId);
  };
  setPopoverOpen01 = async item => {
    await this.setState({
      popoverOpen01: false,
      itemId1: item.model._id
    });
    // this.setState({popoverOpen01 :!this.state.popoverOpen01})
    this.setState({ popoverOpen01: true, popOverItem01: item });
  };
  setPopoverOpen02 = async item => {
    await this.setState({
      popoverOpen02: false,
      itemId2: item.model._id
    });
    // this.setState({popoverOpen02 :!this.state.popoverOpen02})
    this.setState({ popoverOpen02: true, popOverItem02: item });
  };

  setPopoverOpen03 = async item => {
    await this.setState({
      popoverOpen03: false,
      itemId3: item.model._id
    });
    // this.setState({popoverOpen03 :!this.state.popoverOpen03})
    this.setState({ popoverOpen03: true, popOverItem03: item });
  };

  setPopover01Close = () => {
    this.setState({ popoverOpen01: false });
  };
  setPopover02Close = () => {
    this.setState({ popoverOpen02: false });
  };
  setPopover03Close = () => {
    this.setState({ popoverOpen03: false });
  };

  toggle = e => {
    this.setState({ modal: !this.state.modal });
  };
  plustoggle = e => {
    this.setState({ plusmodal: !this.state.plusmodal });
  };
  cltoggle = e => {
    this.setState({ clmodal: !this.state.clmodal });
  };

  handleRefresh = () => {
    // by calling this method react re-renders the component
    // this.setState({});
  };

  goalhandleChange = goalselectedOption => {
    this.setState({ goalselectedOption });
  };
  campeignhandleChange = campeignoptions => {
    this.setState({ campeignoptions });
  };

  toggler = tab => {
    if (this.state.activeTab !== tab) this.setState({ activeTab: tab });
  };

  componentDidMount() {
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];
    let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));
    getAccounts(token, businessId).then(resu => {
      if (resu) {
        resu.payload.map(e => {
          return e.type == "adwords" ? this.setState({ adworddata: e }) : "";
        });

        if (this.state.adworddata && this.state.adworddata.campaigns) {
          //     this.state.adworddata.campaigns.map(e=>
          // {
          //   return(e.responsive_search_problems != 0 || e.responsive_search_problems != '0' ? this.setState({responsiveadext : e}):'')
          // })
          //   console.log(this.state.responsiveadext);
          let count = 0;
          this.state.adworddata.campaigns.map((itx, i) => {
            if (itx.ad_problems !== 0 || itx.ad_problems != "0") {
              count = itx.ad_problems + count;
            }
          });
          this.setState({ adcount: count });
        }
        if (this.state.adworddata) {
          const [
            extensionsMissing,
            extensionsTotal
          ] = this.getExtensionsProgress(this.state.adworddata);
          this.setState({
            extensionsMissing: extensionsMissing,
            extensionsTotal: extensionsTotal
          });
        }
      }
    });
    this.summriesApi(this.state.selectedDate);
    this.adsync();
    this.metricssync();
    this.extensionsync();
  }

  chevronhandler = () => {
    this.setState({ chevrondat: !this.state.chevrondat });
  };

  chevronhandler2 = () => {
    this.setState({ chevrondat2: !this.state.chevrondat2 });
  };

  getExtensionsProgress(adwordsAccount) {
    if (adwordsAccount) {
      const { extensions = [] } = adwordsAccount.configuration;

      let missingExtensionsCount = 0;
      let totalCount = 0;
      for (const campaign of adwordsAccount.campaigns) {
        for (const ext of extensions) {
          if (campaign.disabled_extensions.includes(ext)) continue;
          totalCount += 1;

          if (!campaign.extensions || !campaign.extensions.includes(ext)) {
            missingExtensionsCount += 1;
          }
        }
      }
      return [missingExtensionsCount, totalCount];
    }
  }

  adsync = async () => {
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];

    let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    let request = {
      businessId: businessId,
      type: "ad_problems"
    };
    fetchData(
      SYNC,
      {
        replace: {
          "/syncId": ""
        }
      },
      { method: "POST", body: JSON.stringify(request) }
    ).then(resu => {
      const date = new Date(resu.date);
      const date2 = new Date(date.toISOString());
      const date3 = date2.toString();
      const date4 = date3.split(" G")[0];
      this.setState({ adsyncdata: date4 });
    });
  };

  metricssync = async () => {
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];

    let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    let request = {
      businessId: businessId,
      type: "metrics"
    };
    fetchData(
      SYNC,
      {
        replace: {
          "/syncId": ""
        }
      },
      { method: "POST", body: JSON.stringify(request) }
    ).then(resu => {
      const date = new Date(resu.date);
      const date2 = new Date(date.toISOString());
      const date3 = date2.toString();
      const date4 = date3.split(" G")[0];
      this.setState({ metricssyncdata: date4 });
    });
  };

  extensionsync = async () => {
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];

    let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    let request = {
      businessId: businessId,
      type: "extensions"
    };
    fetchData(
      SYNC,
      {
        replace: {
          "/syncId": ""
        }
      },
      { method: "POST", body: JSON.stringify(request) }
    ).then(resu => {
      const date = new Date(resu.date);
      const date2 = new Date(date.toISOString());
      const date3 = date2.toString();
      const date4 = date3.split(" G")[0];
      this.setState({ extensionsyncdata: date4 });
    });
  };

  goaltypehandler = goalcal => {
    if (goalcal === "value_over_spend") {
      return "Rev/Cost";
    }
    if (goalcal === "cost_per_sale") {
      return "Sales";
    }
    if (goalcal === "cost_per_lead") {
      return "Leads";
    }
    return "Leads";
  };

  addcounter = () => {
    this.setState({ adcount: this.addcount + 1 });
  };

  handleChange = selectedOption => {
    this.setState({ selectedDate: selectedOption.value });
    this.summriesApi(selectedOption.value);
    // this.setState({ selectedOption });
  };
  handleChangeUser = optionsManagerctl => {
    this.setState({ optionsManagerctl });
  };
  render() {
    let monthsData = [];
    var d = new Date();
    var months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];
    for (var i = 0; i < 6; i++) {
      let data = new Date(d.getFullYear(), d.getMonth() - i, 1);
      monthsData.push({
        value:
          parseInt(data.getMonth() + parseInt(1)) +
          "-" +
          data.toLocaleDateString("en-US", { year: "numeric" }),
        label:
          months[data.getMonth()] +
          " " +
          data.toLocaleDateString("en-US", { year: "numeric" })
      });
    }

    var tempDate = new Date();
    var dateval =
      tempDate.getFullYear() +
      "-" +
      (tempDate.getMonth() + 1) +
      "-" +
      tempDate.getDate() +
      " " +
      tempDate.getHours() +
      ":" +
      tempDate.getMinutes() +
      ":" +
      tempDate.getSeconds();
    const { retdata } = this.props;
    // const {jsondata} = this.props
    let datatoset = retdata.sumdetdata;
    let namesetter = retdata.jsondata;
    let moddata = {};
    if (namesetter) {
      if (namesetter.results) {
        moddata = namesetter.results[0];
      }
    }
    if (retdata.jsondata.results) {
      if (retdata.jsondata.results[0].model_type == "business_group") {
        namesetter = retdata.jsondata.results[0].sub_summaries[0];
        moddata = retdata.jsondata.results[0].sub_summaries[0];
      }
    }

    const { adworddata } = this.state;
    // if(namesetter && namesetter.results)
    // {
    //   moddata.push(namesetter.results[0])
    // }
    const bsname = JSON.parse(localStorage.getItem("oneBusiness")).name;
    const { selectedOption } = this.state;
    const { optionsManagerctl } = this.state;
    const { goalselectedOption } = this.state;
    const { campeignoptions } = this.state;
    let scoreset = [];
    scoreset.push(parseInt(datatoset.score));
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];

    return (
      <div className="dashboard-wrapper details-wrapper details-main-section">
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>Details - {bsname} - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        {retdata.sumdetdata ? (
          <>
            <Card className="mb-0">
              <CardBody className>
                <div className="search-filter-wrapper">
                  <div className="filter-inner-wrapper d-inline-flex">
                    <div className="month-selector">
                      <div className="custom-arrow-hide">
                        <Select
                          className="React flex-fill"
                          classNamePrefix="select"
                          placeholder="Month "
                          name="color"
                          // value={selectedOption}
                          onChange={this.handleChange}
                          options={monthsData}
                        />
                      </div>
                    </div>
                    {/* <div className="d-inline-flex ml-2 search-table-data">
                  <FormGroup className="mb-0">
                    <Input
                      type="text"
                      name="name"
                      id="businessname"
                      placeholder="Search here"
                    ></Input>
                    <div className="search-icon">{ComonIcons.Search}</div>
                  </FormGroup>
                </div> */}
                  </div>
                  <div className="ml-auto reset-btn-block d-inline-flex">
                    <div className=" d-flex align-items-center justify-content-end">
                      <div className="h5 mb-0 ib-tx-forth">
                        Data as of {this.state.metricssyncdata}
                      </div>
                      <div
                        className="c-pointer link"
                        onClick={this.metricssync}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.1491 0C16.7373 0 16.4034 0.328324 16.4034 0.733348V3.41219C12.5647 -0.243031 6.44013 -0.145492 2.72371 3.62996C0.972254 5.40925 -0.00483142 7.79011 1.7965e-05 10.2667C1.7965e-05 10.6717 0.333839 11 0.745644 11C1.15745 11 1.49123 10.6717 1.49123 10.2667C1.49214 5.81157 5.16488 2.20069 9.6946 2.20159C11.9951 2.20202 14.1896 3.1527 15.7429 4.82165L12.4398 5.90477C12.0486 6.03277 11.837 6.44841 11.9671 6.83315C12.0973 7.21789 12.5199 7.42607 12.911 7.29807L17.3847 5.83142C17.6901 5.73139 17.8957 5.44986 17.8947 5.1333V0.733305C17.8947 0.328324 17.5609 0 17.1491 0Z"
                            fill="#7360FF"
                          />
                          <path
                            d="M19.2544 9C18.8426 9 18.5088 9.32832 18.5088 9.73334C18.5079 14.1884 14.8351 17.7993 10.3054 17.7984C8.00489 17.7979 5.81039 16.8473 4.25709 15.1783L7.56015 14.0952C7.95133 13.9672 8.163 13.5516 8.03285 13.1668C7.90271 12.7821 7.48011 12.5739 7.08892 12.7019L2.61525 14.1686C2.30986 14.2686 2.10422 14.5501 2.10523 14.8667V19.2667C2.10523 19.6717 2.43905 20 2.85086 20C3.26266 20 3.59648 19.6717 3.59648 19.2667V16.5878C7.4352 20.243 13.5599 20.1455 17.2762 16.37C19.0277 14.5907 20.0048 12.2099 19.9999 9.73334C20 9.32832 19.6662 9 19.2544 9Z"
                            fill="#7360FF"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="app-table comon-budget-table mt-1 horizontal-responsive-table">
                  <Table bordered responsive className="businessinfo-tbl">
                    <thead>
                      <tr
                        className="fisrt-row-th"
                        style={{ background: "#f2f2f2" }}
                      >
                        <th className="center-align business-name-column"></th>
                        {/* <th className="text-center common-clm monthly-budget-clm span-2 hide-border"></th> */}
                        <th
                          className="text-center common-clm first monthly-budget-clm span-1"
                          colSpan="2"
                        >
                          Monthly Budget
                        </th>
                        <th
                          className="text-center common-clm daily-spend-clm"
                          colSpan="2"
                        >
                          Daily Spend
                        </th>
                        <th
                          className=" text-center common-clm performance"
                          colSpan="4"
                        >
                          Performance
                        </th>
                        <th
                          className="text-center common-clm text-main-primary"
                          colSpan="5"
                        >
                          Action Center
                        </th>
                      </tr>
                      <tr
                        className="second-row-th"
                        style={{ background: "#f2f2f2" }}
                      >
                        <th className="center-align business-name-column">
                          <div className="d-flex align-items-center justify-content-between ">
                            <div className="blk-1"> Business Name </div>
                            {/* <div className="block-2 d-inline-flex align-items-center">
                        <label className="react-toggle-wrapper d-inline-flex align-middle">
                            <Toggle defaultChecked={this.state.isChecked} />
                        </label>
                        <div className=""><h6 className="mb-0">Expand All</h6></div>
                        </div> */}
                          </div>
                        </th>
                        <th className="text-center common-clm monthly-budget-clm  span-2 value-round-column">
                          <span className="position-relative">
                            <span className="sorting-arrow left fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>{" "}
                            {ComonIcons.goal}
                          </span>
                        </th>
                        <th className="text-center common-clm monthly-budget-clm span-1">
                          <span className="position-relative">
                            Current Spend
                            <span className="sorting-arrow fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>
                          </span>
                        </th>
                        {/* daily spend  column start */}
                        <th className="text-center common-clm daily-spend-clm span-2 value-round-column">
                          <span className="position-relative">
                            {" "}
                            <span className="sorting-arrow fade-in-custom left">
                              {ComonIcons.ArrowTableDown}
                            </span>
                            {ComonIcons.goal}
                          </span>
                        </th>
                        <th className="text-center common-clm  daily-spend-clm span-1">
                          <span className="position-relative">
                            <span className="sorting-arrow fade-in-custom left">
                              {ComonIcons.ArrowTableDown}
                            </span>
                            Yday
                          </span>
                        </th>{" "}
                        {/* daily spend column end */}
                        <th className="text-center common-clm  performance-clm span-1">
                          Type
                        </th>{" "}
                        <th className="text-center common-clm  performance-clm span-2">
                          Results
                        </th>
                        <th className="text-center common-clm performance-clm span-3 value-round-column">
                          <span className="position-relative">
                            <span className="sorting-arrow fade-in-custom left">
                              {ComonIcons.ArrowTableDown}
                            </span>
                            {ComonIcons.goal}
                          </span>
                        </th>
                        <th className="text-center common-clm performance-clm span-4 current-column">
                          Current
                        </th>
                        {/* performance column start */}
                        {/* performance column end */}
                        {/* action column start */}
                        <th
                          className="text-center common-clm action-clm checked-clm value-round-column"
                          data-tip="Tasks"
                        >
                          <span className="position-relative">
                            {" "}
                            {ComonIcons.checked_lt}
                            <span className="sorting-arrow fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>
                          </span>
                        </th>
                        <th
                          className="text-center common-clm action-clm search-bucket span-2"
                          data-tip="SQR"
                        >
                          <span className="position-relative">
                            {ComonIcons.serach_with_bucket_lt}
                            <span className="sorting-arrow fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>
                          </span>
                        </th>
                        <th
                          className="text-center common-clm  action-clm setting-clm span-1"
                          data-tip="Setup"
                        >
                          {ComonIcons.setting_lt}
                        </th>
                        <th
                          className="text-center common-clm  action-clm cart-bucket span-1"
                          data-tip="Merchant center"
                        >
                          <span className="position-relative">
                            {ComonIcons.cart_lt}
                            <span className="sorting-arrow fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>
                          </span>
                          <ReactTooltip />
                        </th>
                        <th
                          className="text-center common-clm action-clm speedometer value-round-column"
                          data-tip="Score"
                        >
                          <span className="position-relative">
                            {ComonIcons.speedometer}
                            <span className="sorting-arrow fade-in-custom">
                              {ComonIcons.ArrowTableDown}
                            </span>
                          </span>
                        </th>
                        {/*action column end */}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="main-tr">
                        {namesetter ? (
                          <>
                            <td className="center-align business-name-column">
                              <span className="d-inline-flex">
                                {/* <span className="cursor-pointer">
                        {ComonIcons.Newchevdown}
                      </span> */}
                              </span>
                              {moddata && moddata.model ? (
                                <>
                                  <BusinessName_clm
                                    bi_cls="main"
                                    bsicon={true}
                                    // bslink = {datatoset}
                                    modelname={"business"}
                                    actionIcon={ComonIcons.edit_lt}
                                    actionIconClick={() =>
                                      this.actionClicked(
                                        "business",
                                        moddata.model
                                      )
                                    }
                                    data={moddata ? moddata.model : ""}
                                    imgcheck="business"
                                  />{" "}
                                </>
                              ) : (
                                ""
                              )}
                            </td>
                          </>
                        ) : (
                          ""
                        )}
                        <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                          {datatoset && datatoset.budgetConfirmedAt ? (
                            <>
                              <Value_round_column2
                                // customClass={
                                //   datatoset.modelName === "business"
                                //     ? this.getCustomClass(
                                //         datatoset.budgetConfirmedAt
                                //       )
                                //     : "d-none"
                                // }
                                name="budget"
                                budget={datatoset}
                                modelType="business"
                                confirmClick={e => {
                                  confirm("confirm", datatoset.budgetId);
                                }}
                                valueClass="nrm"
                                value={`$${Math.round(datatoset.monthBudget)
                                  .toString()
                                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`}
                              />
                            </>
                          ) : (
                            ""
                          )}
                        </td>
                        {datatoset.scoreDetails ? (
                          <>
                            <td
                              className="common-clm monthly-budget-clm span-1"
                              id="progressbar"
                              data-tip={`Total spend : ${Math.round(
                                datatoset.scoreDetails.spend
                              )}`}
                            >
                              <div className="progress-bar-wrapper">
                                <div className="progress-bar-block d-flex align-items-center">
                                  {retdata.sumdetdata.scoreDetails ? (
                                    <>
                                      <Progress
                                        className={progressColor(
                                          datatoset.monthBudget,
                                          Math.ceil(
                                            datatoset.scoreDetails.spend
                                          ),
                                          Math.ceil(
                                            datatoset.scoreDetails.plannedSpend
                                          )
                                        )}
                                        value={
                                          (datatoset.scoreDetails.spend /
                                            datatoset.monthBudget) *
                                          100
                                        }
                                      />
                                      <span className="percentage">{`${(
                                        (datatoset.scoreDetails.spend /
                                          datatoset.monthBudget) *
                                        100
                                      ).toFixed(2)}%`}</span>
                                      <div className="value-blk">
                                        {`$${Math.round(
                                          datatoset.scoreDetails.spend
                                        )
                                          .toString()
                                          .replace(
                                            /\B(?=(\d{3})+(?!\d))/g,
                                            ","
                                          )}`}{" "}
                                      </div>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {datatoset.scoreDetails &&
                                  datatoset.previousScoreDetails ? (
                                    <>
                                      {/* <div className="increase-value red">{(((datatoset.scoreDetails.spend-datatoset.scoreDetails.plannedSpend)/datatoset.scoreDetails.plannedSpend)*100).toFixed(2)}%</div> */}
                                      <div className="decrease-value red">
                                        {(
                                          ((datatoset.previousScoreDetails
                                            .spend -
                                            datatoset.previousScoreDetails
                                              .plannedSpend) /
                                            datatoset.previousScoreDetails
                                              .plannedSpend) *
                                          100
                                        ).toFixed(2)}
                                        %
                                      </div>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                </div>
                              </div>
                              <ReactTooltip />
                            </td>
                          </>
                        ) : (
                          ""
                        )}
                        {/* daily spend  column start */}
                        {datatoset.scoreDetails ? (
                          <>
                            <td
                              className="text-center common-clm daily-spend-clm span-2 value-round-column"
                              data-tip={`Yesterday Pace : ${Math.round(
                                datatoset.previousScoreDetails.pace
                              )}`}
                            >
                              {datatoset ? (
                                <Value_round_column2
                                  customClass="d-none"
                                  valueClass="ib-tx-fifth"
                                  value={`$${Math.round(
                                    datatoset.scoreDetails.pace
                                  )
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`}
                                />
                              ) : (
                                ""
                              )}
                              <ReactTooltip />
                            </td>

                            {datatoset.previousScoreDetails ? (
                              <td
                                data-tip={`Today spend : ${Math.round(
                                  datatoset.scoreDetails.spendToday
                                )}`}
                                className="text-center common-clm  daily-spend-clm span-1"
                              >
                                <div id="spend01" className="position-relative">
                                  <div className="value-blk">
                                    {" "}
                                    {`$${Math.round(
                                      datatoset.previousScoreDetails.spendToday
                                    )
                                      .toString()
                                      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`}
                                  </div>
                                  <div className="increase-value red">100%</div>
                                  <div className="decrease-value red">
                                    {(
                                      ((datatoset.previousScoreDetails.spend -
                                        datatoset.previousScoreDetails
                                          .plannedSpend) /
                                        datatoset.previousScoreDetails
                                          .plannedSpend) *
                                      100
                                    ).toFixed(2)}
                                    %
                                  </div>
                                </div>
                                <ReactTooltip />
                              </td>
                            ) : (
                              ""
                            )}
                          </>
                        ) : (
                          ""
                        )}

                        {/* daily spend column end */}
                        {datatoset.previousScoreDetails ? (
                          <>
                            {" "}
                            <td className="text-center common-clm  performance-clm span-1">
                              {this.goaltypehandler(moddata.budget.goal_type)}
                            </td>
                            <td
                              data-tip={`As of yesterday we had : ${Math.round(
                                datatoset.previousScoreDetails.results
                              )} sales`}
                              id="result01"
                              className="text-center common-clm  performance-clm span-2"
                            >
                              {Math.round(datatoset.scoreDetails.results)}
                              <ReactTooltip />
                            </td>
                            <td
                              data-tip={`Cost Target is : ${Math.round(
                                datatoset.scoreDetails.goal
                              )} per sale`}
                              className="text-center common-clm performance-clm span-3 value-round-column"
                            >
                              {datatoset && datatoset.goalConfirmedAt ? (
                                <>
                                  <Value_round_column2
                                    // customClass={
                                    //   moddata.model.model_type === "business"
                                    //     ? this.getCustomClass(
                                    //         datatoset.goalConfirmedAt
                                    //       )
                                    //     : "d-none"
                                    // }
                                    name="goal"
                                    budget={datatoset}
                                    modelType="business"
                                    confirmClick={e =>
                                      confirm(
                                        "confirm_goal",
                                        datatoset.budgetId
                                      )
                                    }
                                    valueClass="ib-tx-fifth w-auto"
                                    value={`$${datatoset.scoreDetails.goal.toFixed(
                                      2
                                    )}`}
                                  />
                                </>
                              ) : (
                                ""
                              )}

                              <ReactTooltip />
                            </td>
                            <td
                              data-tip={`As of yesterday we had : ${Math.round(
                                datatoset.previousScoreDetails.ratio
                              )} sales`}
                              id="ratio01"
                              className="text-center common-clm performance-clm span-4 current-column"
                            >
                              <div className="position-relative">
                                <div class="decrease-value light">-0%</div>

                                <span>
                                  {datatoset.scoreDetails.ratio.toFixed(2)}
                                </span>
                              </div>
                            </td>{" "}
                          </>
                        ) : (
                          ""
                        )}

                        {/* performance column start */}

                        {/* performance column end */}
                        {/* action column start */}
                        <td className="text-center common-clm action-clm checked-clm value-round-column">
                          <div
                            onClick={() =>
                              history.push(`/businesses/${businessId}/tasks`)
                            }
                            className="c-pointer"
                          >
                            {" "}
                            {datatoset.taskCount}{" "}
                          </div>
                        </td>
                        <td className="text-center common-clm action-clm search-bucket  span-2">
                          <div>
                            <span
                              onClick={() =>
                                history.push(`/businesses/${businessId}/sqr`)
                              }
                            >
                              {datatoset && datatoset.scoreDetails ? (
                                Math.round(
                                  datatoset.scoreDetails.sqrProgress
                                ) >= 100 ? (
                                  <Check size={25} />
                                ) : Math.round(
                                    datatoset.scoreDetails.sqrProgress
                                  ) < 1 ? null : (
                                  <div
                                    className="apex-wrapper"
                                    style={{ width: "105px" }}
                                  >
                                    <ReactApexChart
                                      options={this.state.options}
                                      series={[
                                        Math.round(
                                          datatoset.scoreDetails.sqrProgress
                                        )
                                      ]}
                                      type="radialBar"
                                    />
                                  </div>
                                )
                              ) : null}{" "}
                            </span>
                          </div>{" "}
                        </td>

                        <td className="text-center common-clm  action-clm setting-clm span-1">
                          {datatoset.scoreDetails ? (
                            <>
                              {/* setup progress apex */}
                              <span>
                                {datatoset.scoreDetails.setupProgress <
                                "100" ? (
                                  <>
                                    {" "}
                                    <div
                                      className="apex-wrapper"
                                      style={{ width: "105px" }}
                                    >
                                      <ReactApexChart
                                        options={this.state.options}
                                        series={[
                                          datatoset.scoreDetails.setupProgress
                                        ]}
                                        type="radialBar"
                                      />
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <span className="cursor-pointer">
                                      <svg
                                        width="12"
                                        height="9"
                                        className="arrow-check"
                                        viewBox="0 0 12 9"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M0 4.88285L4.10933 9L12 1.11716L10.8672 0L4.10933 6.74996L1.11715 3.75782L0 4.88285Z"
                                          fill="#888888"
                                        />
                                      </svg>
                                    </span>
                                  </>
                                )}
                              </span>
                            </>
                          ) : (
                            ""
                          )}
                        </td>

                        <td className="text-center common-clm  action-clm cart-bucket  span-1">
                          <div>
                            <span
                              onClick={() =>
                                history.push(
                                  `/businesses/${businessId}/merchant`
                                )
                              }
                            >
                              {datatoset && datatoset.scoreDetails ? (
                                Math.round(
                                  datatoset.scoreDetails.adExtensionsProgress
                                ) >= 100 ? (
                                  <Check size={25} />
                                ) : Math.round(
                                    datatoset.scoreDetails.adExtensionsProgress
                                  ) < 1 ? null : (
                                  <div
                                    className="apex-wrapper"
                                    style={{ width: "105px" }}
                                  >
                                    <ReactApexChart
                                      options={this.state.options}
                                      series={[
                                        Math.round(
                                          datatoset.scoreDetails
                                            .adExtensionsProgress
                                        )
                                      ]}
                                      type="radialBar"
                                    />
                                  </div>
                                )
                              ) : null}{" "}
                            </span>
                          </div>
                        </td>

                        <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                          <div
                            className="apex-wrapper"
                            style={{ width: "110px" }}
                          >
                            {namesetter && moddata ? (
                              <>
                                <div
                                  ref={this.popoverAnchor}
                                  // onClick={() => {this.setPopoverOpen01(namesetter.results[0])}}
                                  onMouseEnter={() => {
                                    this.setPopoverOpen01(moddata);
                                  }}
                                  onMouseLeave={() => {
                                    this.setPopover01Close();
                                  }}
                                >
                                  {moddata && moddata.model ? (
                                    <div
                                      className
                                      id={`controlledPopover${moddata.model._id}`}
                                      // onClick={() => {
                                      //   this.setPopoverOpen();
                                      // }}

                                      Controlled
                                    >
                                      <ReactApexChart
                                        style={{ width: "110px" }}
                                        options={this.state.options2}
                                        series={scoreset}
                                        type="radialBar"
                                      />
                                    </div>
                                  ) : (
                                    ""
                                  )}
                                </div>{" "}
                              </>
                            ) : (
                              ""
                            )}
                          </div>
                        </td>
                      </tr>
                      {datatoset.childSummaries
                        ? datatoset.childSummaries.map((itm, i) => {
                            return (
                              <>
                                {itm.monthBudget != "0" ? (
                                  <>
                                    <tr className="sub-tr ">
                                      <td className="center-align business-name-column">
                                        {itm && moddata ? (
                                          <>
                                            {moddata.sub_summaries ? (
                                              <>
                                                {moddata.sub_summaries.map(
                                                  (dta, i) => {
                                                    return (
                                                      <>
                                                        {dta.model._id ==
                                                        itm.host ? (
                                                          <>
                                                            {/* <span className="cursor-pointer d-inline-flex">
                                      {ComonIcons.Newchevdown}
                                    </span> */}
                                                            <BusinessName_clm
                                                              bsicon={true}
                                                              bi_cls="main"
                                                              ac_block={
                                                                itm.modelName ===
                                                                "business"
                                                                  ? ""
                                                                  : "d-none"
                                                              }
                                                              plus_block={
                                                                itm.modelName ===
                                                                "Account"
                                                                  ? ""
                                                                  : "d-none"
                                                              }
                                                              edit_block={
                                                                itm.modelName ===
                                                                "CampaignGroup"
                                                                  ? ""
                                                                  : "d-none"
                                                              }
                                                              actionIcon={
                                                                ComonIcons.plus_with_cover
                                                              }
                                                              soacialIcons={
                                                                itm.modelName ===
                                                                "Account"
                                                                  ? this.getSocialIcon(
                                                                      dta.model
                                                                        .type
                                                                    )
                                                                  : ""
                                                              }
                                                              actionIconClick={() =>
                                                                this.actionClicked(
                                                                  "Account",
                                                                  dta.model
                                                                )
                                                              }
                                                              data={
                                                                itm && itm.name
                                                                  ? itm
                                                                  : ""
                                                              }
                                                            />
                                                          </>
                                                        ) : (
                                                          ""
                                                        )}
                                                      </>
                                                    );
                                                  }
                                                )}
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        ) : (
                                          ""
                                        )}
                                      </td>
                                      <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                        {itm ? (
                                          <>
                                            {itm && moddata ? (
                                              <>
                                                {moddata.sub_summaries ? (
                                                  <>
                                                    {moddata.sub_summaries.map(
                                                      (dta, i) => {
                                                        return (
                                                          <>
                                                            {dta.model._id ==
                                                            itm.host ? (
                                                              <>
                                                                <Value_round_column2
                                                                  // customClass={
                                                                  //     itm.modelName === "business"
                                                                  //       ? this.getCustomClass(
                                                                  //           itm.budgetConfirmedAt
                                                                  //         )
                                                                  //       : "d-none"
                                                                  //   }
                                                                  // name="budgetttt"
                                                                  // budget={itm}
                                                                  // modelType="aassdddff"
                                                                  confirmClick={e => {
                                                                    confirm(
                                                                      "confirm",
                                                                      itm.budgetId
                                                                    );
                                                                  }}
                                                                  valueClass="nrm"
                                                                  value={`$${Math.round(
                                                                    itm.monthBudget
                                                                  )
                                                                    .toString()
                                                                    .replace(
                                                                      /\B(?=(\d{3})+(?!\d))/g,
                                                                      ","
                                                                    )}`}
                                                                />
                                                              </>
                                                            ) : (
                                                              ""
                                                            )}
                                                          </>
                                                        );
                                                      }
                                                    )}
                                                  </>
                                                ) : (
                                                  ""
                                                )}
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        ) : (
                                          ""
                                        )}
                                      </td>
                                      <td
                                        className="common-clm monthly-budget-clm span-1"
                                        id="progressbar2"
                                        data-tip={`Total spend : ${Math.round(
                                          itm.scoreDetails.spend
                                        )}`}
                                      >
                                        <div className="progress-bar-wrapper">
                                          <div className="progress-bar-block d-flex align-items-center">
                                            <Progress
                                              className={progressColor(
                                                itm.monthBudget,
                                                Math.ceil(
                                                  itm.scoreDetails.spend
                                                ),
                                                Math.ceil(
                                                  itm.scoreDetails.plannedSpend
                                                )
                                              )}
                                              value={
                                                (itm.scoreDetails.spend /
                                                  itm.monthBudget) *
                                                100
                                              }
                                            />
                                            <span className="percentage">{`${(
                                              (itm.scoreDetails.spend /
                                                itm.monthBudget) *
                                              100
                                            ).toFixed(2)}%`}</span>
                                            <div className="value-blk">{`$${Math.round(
                                              itm.scoreDetails.spend
                                            )
                                              .toString()
                                              .replace(
                                                /\B(?=(\d{3})+(?!\d))/g,
                                                ","
                                              )}`}</div>

                                            {itm.scoreDetails &&
                                            itm.previousScoreDetails ? (
                                              <>
                                                {/* <div className="increase-value red">{(((itm.scoreDetails.spend-itm.scoreDetails.plannedSpend)/itm.scoreDetails.plannedSpend)*100).toFixed(2)}%</div> */}
                                                <div className="decrease-value red">
                                                  {(
                                                    ((itm.previousScoreDetails
                                                      .spend -
                                                      itm.previousScoreDetails
                                                        .plannedSpend) /
                                                      itm.previousScoreDetails
                                                        .plannedSpend) *
                                                    100
                                                  ).toFixed(2)}
                                                  %
                                                </div>
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                        </div>
                                        <ReactTooltip />
                                      </td>
                                      {/* daily spend  column start */}
                                      {itm.scoreDetails ? (
                                        <>
                                          <td
                                            className="text-center common-clm daily-spend-clm span-2 value-round-column"
                                            data-tip={`Yesterday Pace : ${Math.round(
                                              itm.previousScoreDetails.pace
                                            )}`}
                                          >
                                            {itm ? (
                                              <Value_round_column2
                                                budget={itm}
                                                iconcheck={true}
                                                customClass="d-none"
                                                valueClass="ib-tx-fifth"
                                                id="pace02"
                                                value={`$${Math.round(
                                                  itm.scoreDetails.pace
                                                )
                                                  .toString()
                                                  .replace(
                                                    /\B(?=(\d{3})+(?!\d))/g,
                                                    ","
                                                  )}`}
                                              />
                                            ) : (
                                              ""
                                            )}
                                            <ReactTooltip />
                                          </td>
                                          <td
                                            className="text-center common-clm  daily-spend-clm span-1"
                                            data-tip={`Today Spend : ${Math.round(
                                              itm.scoreDetails.spendToday
                                            )}`}
                                          >
                                            <div
                                              id="spend02"
                                              className="position-relative"
                                            >
                                              <div className="value-blk">{`$${Math.round(
                                                itm.previousScoreDetails
                                                  .spendToday
                                              )
                                                .toString()
                                                .replace(
                                                  /\B(?=(\d{3})+(?!\d))/g,
                                                  ","
                                                )}`}</div>
                                              <div className="increase-value red">
                                                100%
                                              </div>
                                              <div className="decrease-value red">
                                                {(
                                                  ((itm.previousScoreDetails
                                                    .spend -
                                                    itm.previousScoreDetails
                                                      .plannedSpend) /
                                                    itm.previousScoreDetails
                                                      .plannedSpend) *
                                                  100
                                                ).toFixed(2)}
                                                %
                                              </div>
                                            </div>
                                            <ReactTooltip />
                                          </td>
                                        </>
                                      ) : (
                                        ""
                                      )}
                                      {/* daily spend column end */}
                                      <td className="text-center common-clm  performance-clm span-1">
                                        {itm && moddata ? (
                                          <>
                                            {moddata.sub_summaries ? (
                                              <>
                                                {moddata.sub_summaries.map(
                                                  (dta, i) => {
                                                    return (
                                                      <>
                                                        {dta.model._id ==
                                                        itm.host ? (
                                                          <>
                                                            {this.goaltypehandler(
                                                              dta.budget
                                                                .goal_type
                                                            )}
                                                          </>
                                                        ) : (
                                                          ""
                                                        )}
                                                      </>
                                                    );
                                                  }
                                                )}
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        ) : (
                                          ""
                                        )}
                                      </td>

                                      <td
                                        id="result02"
                                        className="text-center common-clm  performance-clm span-2"
                                        data-tip={`As of yesterday we had : ${Math.round(
                                          itm.previousScoreDetails.results
                                        )} sales`}
                                      >
                                        {Math.round(itm.scoreDetails.results)}
                                        <ReactTooltip />
                                      </td>
                                      <td
                                        className="text-center common-clm performance-clm span-3 value-round-column"
                                        data-tip={`Cost Target is : ${Math.round(
                                          itm.scoreDetails.goal
                                        )} per sale`}
                                      >
                                        {itm ? (
                                          <Value_round_column2
                                            name="goaley"
                                            budget={itm}
                                            iconcheck={true}
                                            // customClass="d-none"
                                            modelType={"week"}
                                            budget={itm}
                                            id="goal02"
                                            confirmClick={e =>
                                              confirm(
                                                "confirm_goal",
                                                itm.budgetId
                                              )
                                            }
                                            valueClass="ib-tx-fifth w-auto"
                                            value={`$${Math.round(
                                              itm.scoreDetails.goal
                                            ).toFixed(2)}`}
                                          />
                                        ) : (
                                          ""
                                        )}
                                        <ReactTooltip />
                                      </td>
                                      <td
                                        id="ratio02"
                                        className="text-center common-clm performance-clm span-4 current-column"
                                        data-tip={`As of yesterday we had : ${Math.round(
                                          itm.previousScoreDetails.ratio
                                        )} sales`}
                                      >
                                        <div className="position-relative">
                                          <div class="decrease-value light">
                                            -0%
                                          </div>
                                          <span>
                                            {itm.scoreDetails.ratio.toFixed(2)}
                                          </span>
                                        </div>
                                        <ReactTooltip />
                                      </td>
                                      {/* performance column start */}
                                      {/* performance column end */}
                                      {/* action column start */}
                                      <td className="text-center common-clm action-clm checked-clm value-round-column">
                                        {/* {itm.taskCount} */}
                                      </td>
                                      <td className="text-center common-clm action-clm search-bucket  span-2">
                                        {/* {ComonIcons.search_lt} */}
                                      </td>
                                      <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                        {/* {ComonIcons.True} */}
                                      </td>
                                      <td className="text-center common-clm  action-clm setting-clm span-1"></td>
                                      <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "110px" }}
                                        >
                                          {itm && moddata ? (
                                            <>
                                              {moddata.sub_summaries ? (
                                                <>
                                                  {moddata.sub_summaries.map(
                                                    (dta, i) => {
                                                      return (
                                                        <>
                                                          {dta.model._id ==
                                                          itm.host ? (
                                                            <>
                                                              <div
                                                                className
                                                                id={`controlledPopover${dta.model._id}`}
                                                                // onClick={() => {this.setPopoverOpen(dta)}}
                                                                onMouseEnter={() => {
                                                                  this.setPopoverOpen02(
                                                                    dta
                                                                  );
                                                                }}
                                                                onMouseLeave={() => {
                                                                  this.setPopover02Close();
                                                                }}
                                                                Controlled
                                                              >
                                                                <ReactApexChart
                                                                  style={{
                                                                    width:
                                                                      "110px"
                                                                  }}
                                                                  options={
                                                                    this.state
                                                                      .options2
                                                                  }
                                                                  series={[
                                                                    itm.score
                                                                  ]}
                                                                  type="radialBar"
                                                                />
                                                              </div>
                                                            </>
                                                          ) : (
                                                            ""
                                                          )}
                                                        </>
                                                      );
                                                    }
                                                  )}
                                                </>
                                              ) : (
                                                ""
                                              )}
                                            </>
                                          ) : (
                                            ""
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                    {itm.childSummaries.map(subitm => {
                                      return (
                                        <tr className="sub-tr ar-hide">
                                          <td className="center-align business-name-column">
                                            {subitm && moddata ? (
                                              <>
                                                {moddata.sub_summaries ? (
                                                  <>
                                                    {moddata.sub_summaries.map(
                                                      (dta, i) => {
                                                        return (
                                                          <>
                                                            {dta.sub_summaries.map(
                                                              (resp, i) => {
                                                                return (
                                                                  <>
                                                                    {resp.model
                                                                      ._id ==
                                                                    subitm.host ? (
                                                                      <>
                                                                        <BusinessName_clm
                                                                          bi_cls="main"
                                                                          ac_block={
                                                                            subitm.modelName ===
                                                                            "business"
                                                                              ? ""
                                                                              : "d-none"
                                                                          }
                                                                          plus_block={
                                                                            subitm.modelName ===
                                                                            "Account"
                                                                              ? ""
                                                                              : "d-none"
                                                                          }
                                                                          edit_block={
                                                                            subitm.modelName ===
                                                                            "CampaignGroup"
                                                                              ? ""
                                                                              : "d-none"
                                                                          }
                                                                          actionIcon={
                                                                            ComonIcons.edit_lt
                                                                          }
                                                                          // actionIconClick={this.toggle}
                                                                          soacialIcons={
                                                                            subitm.modelName ===
                                                                            "Account"
                                                                              ? this.getSocialIcon(
                                                                                  resp
                                                                                    .model
                                                                                    .type
                                                                                )
                                                                              : ""
                                                                          }
                                                                          actionIconClick={() =>
                                                                            this.actionClicked(
                                                                              "CampaignGroup",
                                                                              resp.model
                                                                            )
                                                                          }
                                                                          data={
                                                                            subitm &&
                                                                            subitm.name
                                                                              ? subitm
                                                                              : ""
                                                                          }
                                                                        />
                                                                      </>
                                                                    ) : (
                                                                      ""
                                                                    )}
                                                                  </>
                                                                );
                                                              }
                                                            )}
                                                          </>
                                                        );
                                                      }
                                                    )}
                                                  </>
                                                ) : (
                                                  ""
                                                )}
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </td>
                                          <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                            {subitm ? (
                                              <Value_round_column2
                                                name="budgetttt"
                                                budget={subitm}
                                                modelType={subitm.modelName}
                                                confirmClick={e => {
                                                  confirm(
                                                    "confirm",
                                                    subitm.budgetId
                                                  );
                                                }}
                                                valueClass="nrm"
                                                value={`$${Math.round(
                                                  subitm.monthBudget
                                                )
                                                  .toString()
                                                  .replace(
                                                    /\B(?=(\d{3})+(?!\d))/g,
                                                    ","
                                                  )}`}
                                              />
                                            ) : (
                                              ""
                                            )}
                                          </td>
                                          <td
                                            className="common-clm monthly-budget-clm span-1"
                                            data-tip={`Total spend : ${Math.round(
                                              subitm.scoreDetails.spend
                                            )}`}
                                          >
                                            <div className="progress-bar-wrapper">
                                              <div className="progress-bar-block d-flex align-items-center">
                                                <Progress
                                                  className={progressColor(
                                                    subitm.monthBudget,
                                                    Math.ceil(
                                                      subitm.scoreDetails.spend
                                                    ),
                                                    Math.ceil(
                                                      subitm.scoreDetails
                                                        .plannedSpend
                                                    )
                                                  )}
                                                  id="progressbar3"
                                                  value={
                                                    (subitm.scoreDetails.spend /
                                                      subitm.monthBudget) *
                                                    100
                                                  }
                                                />
                                                <span className="percentage">{`${(
                                                  (subitm.scoreDetails.spend /
                                                    subitm.monthBudget) *
                                                  100
                                                ).toFixed(2)}%`}</span>
                                                <div className="value-blk">
                                                  {" "}
                                                  {`$${Math.round(
                                                    subitm.scoreDetails.spend
                                                  )
                                                    .toString()
                                                    .replace(
                                                      /\B(?=(\d{3})+(?!\d))/g,
                                                      ","
                                                    )}`}
                                                </div>
                                                {subitm.scoreDetails &&
                                                subitm.previousScoreDetails ? (
                                                  <>
                                                    {/* <div className="increase-value red">{(((subitm.scoreDetails.spend-subitm.scoreDetails.plannedSpend)/subitm.scoreDetails.plannedSpend)*100).toFixed(2)}%</div> */}
                                                    <div className="decrease-value red">
                                                      {(
                                                        ((subitm
                                                          .previousScoreDetails
                                                          .spend -
                                                          subitm
                                                            .previousScoreDetails
                                                            .plannedSpend) /
                                                          subitm
                                                            .previousScoreDetails
                                                            .plannedSpend) *
                                                        100
                                                      ).toFixed(2)}
                                                      %
                                                    </div>
                                                  </>
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                            </div>
                                            <ReactTooltip />
                                          </td>
                                          {/* daily spend  column start */}
                                          {subitm.scoreDetails ? (
                                            <>
                                              <td
                                                className="text-center common-clm daily-spend-clm span-2 value-round-column"
                                                data-tip={`Yesterday Pace : ${Math.round(
                                                  subitm.previousScoreDetails
                                                    .pace
                                                )}`}
                                              >
                                                {subitm ? (
                                                  <Value_round_column2
                                                    budget={subitm}
                                                    iconcheck={true}
                                                    customClass="d-none"
                                                    id="pace03"
                                                    valueClass="ib-tx-fifth"
                                                    value={`$${Math.round(
                                                      subitm.scoreDetails.pace
                                                    )
                                                      .toString()
                                                      .replace(
                                                        /\B(?=(\d{3})+(?!\d))/g,
                                                        ","
                                                      )}`}
                                                  />
                                                ) : (
                                                  ""
                                                )}
                                                <ReactTooltip />
                                              </td>
                                              <td
                                                className="text-center common-clm  daily-spend-clm span-1"
                                                data-tip={`Today Spend : ${Math.round(
                                                  subitm.scoreDetails.spendToday
                                                )}`}
                                              >
                                                <div
                                                  id="spend03"
                                                  className="position-relative"
                                                >
                                                  <div className="value-blk">{`$${Math.round(
                                                    subitm.previousScoreDetails
                                                      .spendToday
                                                  )
                                                    .toString()
                                                    .replace(
                                                      /\B(?=(\d{3})+(?!\d))/g,
                                                      ","
                                                    )}`}</div>
                                                  <div className="increase-value red">
                                                    100%
                                                  </div>
                                                  <div className="decrease-value red">
                                                    {(
                                                      ((itm.previousScoreDetails
                                                        .spend -
                                                        itm.previousScoreDetails
                                                          .plannedSpend) /
                                                        itm.previousScoreDetails
                                                          .plannedSpend) *
                                                      100
                                                    ).toFixed(2)}
                                                    %
                                                  </div>
                                                </div>
                                                <ReactTooltip />
                                              </td>
                                            </>
                                          ) : (
                                            ""
                                          )}
                                          {/* daily spend column end */}
                                          <td className="text-center common-clm  performance-clm span-1">
                                            {subitm && moddata ? (
                                              <>
                                                {moddata.sub_summaries ? (
                                                  <>
                                                    {moddata.sub_summaries.map(
                                                      (dta, i) => {
                                                        return (
                                                          <>
                                                            {dta.sub_summaries.map(
                                                              (resp, i) => {
                                                                return (
                                                                  <>
                                                                    {resp.model
                                                                      ._id ==
                                                                    subitm.host ? (
                                                                      <>
                                                                        {this.goaltypehandler(
                                                                          resp
                                                                            .budget
                                                                            .goal_type
                                                                        )}
                                                                      </>
                                                                    ) : (
                                                                      ""
                                                                    )}
                                                                  </>
                                                                );
                                                              }
                                                            )}
                                                          </>
                                                        );
                                                      }
                                                    )}
                                                  </>
                                                ) : (
                                                  ""
                                                )}
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </td>
                                          <td
                                            id="result03"
                                            className="text-center common-clm  performance-clm span-2"
                                            data-tip={`As of yesterday we had : ${Math.round(
                                              subitm.previousScoreDetails
                                                .results
                                            )} sales`}
                                          >
                                            {Math.round(
                                              subitm.scoreDetails.results
                                            )}
                                            <ReactTooltip />
                                          </td>
                                          <td
                                            className="text-center common-clm performance-clm span-3 value-round-column"
                                            data-tip={`Cost Target is : ${Math.round(
                                              subitm.scoreDetails.goal
                                            )} per sale`}
                                          >
                                            {subitm ? (
                                              <Value_round_column2
                                                name="goal"
                                                budget={subitm}
                                                modelType={itm.modelName}
                                                confirmClick={e =>
                                                  confirm(
                                                    "confirm_goal",
                                                    itm.budgetId
                                                  )
                                                }
                                                valueClass="ib-tx-fifth w-auto"
                                                value={`$${itm.scoreDetails.goal.toFixed(
                                                  2
                                                )}`}

                                                // budget={subitm}
                                                // iconcheck={true}
                                                // id="goal03"
                                                //   // customClass="d-none"
                                                //   valueClass="ib-tx-fifth w-auto"
                                                //   value={`$${subitm.scoreDetails.goal}`}
                                              />
                                            ) : (
                                              ""
                                            )}
                                            <ReactTooltip />
                                          </td>

                                          <td
                                            id="ratio03"
                                            className="text-center common-clm performance-clm span-4 current-column"
                                            data-tip={`As of yesterday we had : ${Math.round(
                                              subitm.previousScoreDetails.ratio
                                            )} sales`}
                                          >
                                            <div className="position-relative">
                                              <div class="decrease-value light">
                                                -0%
                                              </div>
                                              <span>
                                                {subitm.scoreDetails.ratio.toFixed(
                                                  2
                                                )}
                                              </span>
                                            </div>
                                            <ReactTooltip />
                                          </td>
                                          {/* performance column start */}
                                          {/* performance column end */}
                                          {/* action column start */}
                                          <td className="text-center common-clm action-clm checked-clm value-round-column">
                                            {/* {subitm.taskCount} */}
                                          </td>
                                          <td className="text-center common-clm action-clm search-bucket  span-2">
                                            {/* {ComonIcons.search_lt} */}
                                          </td>
                                          <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                            {/* {ComonIcons.True} */}
                                          </td>
                                          <td className="text-center common-clm  action-clm setting-clm span-1"></td>
                                          <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                            <div
                                              className="apex-wrapper"
                                              style={{ width: "110px" }}
                                            >
                                              {subitm && moddata ? (
                                                <>
                                                  {moddata.sub_summaries ? (
                                                    <>
                                                      {moddata.sub_summaries.map(
                                                        (dta, i) => {
                                                          return (
                                                            <>
                                                              {dta.sub_summaries.map(
                                                                (resp, i) => {
                                                                  return (
                                                                    <>
                                                                      {resp
                                                                        .model
                                                                        ._id ==
                                                                      subitm.host ? (
                                                                        <>
                                                                          <div
                                                                            className
                                                                            id={`controlledPopover${resp.model._id}`}
                                                                            // onClick={() => {this.setPopoverOpen(dta)}}
                                                                            onMouseEnter={() => {
                                                                              this.setPopoverOpen03(
                                                                                resp
                                                                              );
                                                                            }}
                                                                            onMouseLeave={() => {
                                                                              this.setPopover03Close();
                                                                            }}
                                                                            Controlled
                                                                          >
                                                                            <ReactApexChart
                                                                              style={{
                                                                                width:
                                                                                  "110px"
                                                                              }}
                                                                              options={
                                                                                this
                                                                                  .state
                                                                                  .options2
                                                                              }
                                                                              series={[
                                                                                subitm.score
                                                                              ]}
                                                                              type="radialBar"
                                                                            />
                                                                          </div>
                                                                        </>
                                                                      ) : (
                                                                        ""
                                                                      )}
                                                                    </>
                                                                  );
                                                                }
                                                              )}
                                                            </>
                                                          );
                                                        }
                                                      )}
                                                    </>
                                                  ) : (
                                                    ""
                                                  )}
                                                </>
                                              ) : (
                                                ""
                                              )}
                                            </div>
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </>
                                ) : (
                                  ""
                                )}
                              </>
                            );
                          })
                        : ""}
                    </tbody>
                  </Table>
                </div>
                <div className="d-flex  ">
                  <div className="btn-group details-btn-blocks ">
                    <div className="text-right ">
                      <div className="d-sm-inline-flex btn-1-block">
                        <button
                          className="btn btn-tb-export green w-auto"
                          type="btn"
                        >
                          {ComonIcons.xlcs}{" "}
                          <span
                            className=""
                            onClick={() => AdwordsReportDownloader(businessId)}
                          >
                            Bidding Report
                          </span>
                        </button>
                      </div>
                      <div className="d-sm-inline-flex btn-2-block">
                        <button
                          className="btn btn-tb-export green w-auto"
                          type="btn"
                        >
                          {ComonIcons.xlcs}{" "}
                          <span
                            className=""
                            onClick={() => DeviceReportDownloader(businessId)}
                          >
                            Device Report
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="automatic-check-table app-table comon-budget-table mt-2 horizontal-responsive-table">
                  <Table bordered responsive className="">
                    <thead style={{ backgroundColor: "#F2F2F2" }}>
                      <tr className="head">
                        <th>Automatic Check</th>
                        <th className="refresh-block">Problems</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {this.state.extensionsTotal &&
                        this.state.extensionsMissing ? (
                          <>
                            <td className="" style={{ color: "#7360FF" }}>
                              Ad Extensions
                            </td>
                            <td className="refresh-block">
                              <span className="block-1">
                                <span className="tx-red">
                                  {this.state.extensionsTotal}{" "}
                                </span>
                                /<span> {this.state.extensionsMissing}</span>
                              </span>{" "}
                              <span
                                className="refresh-link"
                                onClick={this.handleRefresh()}
                              >
                                <RefreshCcw size={16} />
                              </span>
                            </td>
                          </>
                        ) : (
                          ""
                        )}
                      </tr>
                      <tr className="">
                        <td className="">
                          {this.state.chevrondat ? (
                            <ChevronDown
                              size={16}
                              onClick={() => this.chevronhandler()}
                            />
                          ) : (
                            <ChevronRight
                              onClick={() => this.chevronhandler()}
                              size={16}
                            />
                          )}{" "}
                          Ad Groups having less than 2 Ads{" "}
                        </td>
                        <td className="refresh-block">
                          <span className="block-1">
                            <span className="tx-red">
                              {this.state.adcount}{" "}
                            </span>
                          </span>{" "}
                          <span className="refresh-link">
                            <RefreshCcw
                              onClick={() => this.extensionsync()}
                              size={16}
                              data-tip={`Synced at ${this.state.extensionsyncdata}`}
                            />
                          </span>
                        </td>
                      </tr>
                      {this.state.chevrondat ? (
                        <>
                          {
                            <>
                              {adworddata ? (
                                <>
                                  {adworddata.campaigns ? (
                                    <>
                                      {adworddata.campaigns.map(itx => {
                                        return (
                                          <>
                                            {itx.ad_problems != "0" ||
                                            itx.ad_problems != 0 ? (
                                              <>
                                                <tr>
                                                  <td className="refresh-block">
                                                    {itx.configuration ? (
                                                      <>
                                                        itx.configuration
                                                        .google_ads_url )}
                                                      </>
                                                    ) : (
                                                      ""
                                                    )}
                                                    <span className="block-1">
                                                      <a
                                                        target="_blank"
                                                        href={
                                                          itx.configuration
                                                            ? `${itx.configuration.google_ads_url}`
                                                            : ""
                                                        }
                                                      >
                                                        {itx.name}
                                                      </a>
                                                    </span>
                                                  </td>
                                                  <td className="refresh-block">
                                                    <span className="block-1">
                                                      {itx.ad_problems}
                                                    </span>
                                                  </td>
                                                </tr>
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        );
                                      })}
                                    </>
                                  ) : (
                                    ""
                                  )}
                                </>
                              ) : (
                                ""
                              )}
                            </>
                          }
                        </>
                      ) : (
                        ""
                      )}

                      <tr className="">
                        <td className="">
                          {this.state.chevrondat2 ? (
                            <ChevronDown
                              size={16}
                              onClick={() => this.chevronhandler2()}
                            />
                          ) : (
                            <ChevronRight
                              onClick={() => this.chevronhandler2()}
                              size={16}
                            />
                          )}{" "}
                          Ad Groups having less than 2 Responsive Search Ads
                        </td>

                        <td className="refresh-block">
                          <span className="block-1">{this.state.adcount}</span>{" "}
                          <span className="refresh-link">
                            <RefreshCcw
                              onClick={() => this.adsync()}
                              data-tip={`Synced at ${this.state.adsyncdata}`}
                              size={16}
                            />
                          </span>
                        </td>
                      </tr>
                      {this.state.chevrondat2 ? (
                        <>
                          {
                            <>
                              {adworddata ? (
                                <>
                                  {adworddata.campaigns ? (
                                    <>
                                      {adworddata.campaigns.map(itx => {
                                        return (
                                          <>
                                            {itx.ad_problems != "0" ||
                                            itx.ad_problems != 0 ? (
                                              <>
                                                <tr>
                                                  <td className="refresh-block">
                                                    <span className="block-1">
                                                      <a
                                                        target="_blank"
                                                        href={
                                                          itx.configuration
                                                            ? `${itx.configuration.google_ads_url}`
                                                            : ""
                                                        }
                                                      >
                                                        {itx.name}
                                                      </a>
                                                    </span>
                                                  </td>
                                                  <td className="refresh-block">
                                                    <span className="block-1">
                                                      {itx.ad_problems}
                                                    </span>
                                                  </td>
                                                </tr>
                                              </>
                                            ) : (
                                              ""
                                            )}
                                          </>
                                        );
                                      })}
                                    </>
                                  ) : (
                                    ""
                                  )}
                                </>
                              ) : (
                                ""
                              )}
                            </>
                          }
                        </>
                      ) : (
                        ""
                      )}
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </>
        ) : (
          ""
        )}
        {this.state.modal ? (
          <ChannelBudget
            isOpen={this.state.modal}
            toggle={this.toggle}
            selectedDate={this.state.selectedDate}
            businessId={this.state.businessId}
            budgetSaved={e => (e === "Success" ? this.summriesApi() : null)}
          />
        ) : null}

        {this.state.plusmodal ? (
          <CampaignModal
            plusmodal={this.state.plusmodal}
            plustoggle={() => this.plustoggle()}
            accountId={this.state.accountId}
            campaignId={this.state.campaignId}
            channel={this.getchannelValue()}
            edit={this.state.edit}
            campaignSaved={msg =>
              msg === "Success" ? this.summriesApi() : null
            }
          />
        ) : null}
        {this.state.popoverOpen01 && moddata ? (
          <Detailspopover
            isOpen={this.state.popoverOpen01}
            toggle={() => this.setPopoverOpen01()}
            item={this.state.popOverItem01}
            toggleIn={() => this.setPopover01Close()}
          />
        ) : null}

        {this.state.popoverOpen02 && moddata ? (
          <Detailspopover
            isOpen={this.state.popoverOpen02}
            toggle={() => this.setPopoverOpen02()}
            item={this.state.popOverItem02}
            toggleIn={() => this.setPopover02Close()}
          />
        ) : null}

        {this.state.popoverOpen03 && moddata ? (
          <Detailspopover
            isOpen={this.state.popoverOpen03}
            toggle={() => this.setPopoverOpen03()}
            item={this.state.popOverItem03}
            toggleIn={() => this.setPopover03Close()}
          />
        ) : null}
      </div>
    );
  }
}

const mapStateToProps = state => {
  return { retdata: state.summaryReducer };
};
export default connect(mapStateToProps, { getSummariesDetailApi })(Details);
