import React from "react";
import { Card, CardBody, Table, FormGroup, Input, Progress , Dropdown,Row,Col,
  DropdownMenu,
  DropdownToggle,DropdownItem } from "reactstrap";
import Toggle from "react-toggle";
import { connect } from "react-redux";
import {
  getSummariesApi,
  getSupporterScores,
  getDashboardSummary
} from "../../redux/actions/apiAction/summariesApi";
import { confirm } from "../../redux/actions/apiAction/dashBoardApi";
import {
  setBusinessId,
  setOneBusiness,
  setTableLoader
} from "../../redux/actions";
import Select from "react-select";
import { ComonIcons } from "../../contents/commonIcons";
import { ChevronDown, ChevronRight, Check, ArrowDown } from "react-feather";
import BusinessName_clm from "../business/dashboard_table_component/businessName_clm";
import Value_round_column from "./dashboard_table_component/value_round_column";
import { Helmet } from "react-helmet";
import ReactApexChart from "react-apexcharts";
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";
import "react-toggle/style.css";
import "../../assets/scss/plugins/forms/switch/react-toggle.scss";
import { history } from "../../history";
import { getUsersApi } from "../../redux/actions/apiAction/userApi";
import { API_ROOT_IP } from "../../constant/config";
import ReactTooltip from "react-tooltip";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import TableLoader from "../../components/TableLoader/TableLoader";
import CampaignModal from "../../components/Dashboard/CampaignModal";
import ChannelBudget from "../../components/Dashboard/ChannelBudget";
import {
  numEn,
  numPrice,
  signNum,
  signPrice
} from "../../validation/numberValidation";
import ScorePopOver from "../../components/Dashboard/ScorePopover";
import facebookadsIco from "../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../assets/img/svg/bing.svg";
import adwordsIco from "../../assets/img/logo/grid-logo/adwords.png";
import { toastr } from "react-redux-toastr";
import DashboardPagination from "../../components/Pagination/DashboardPagination";
import { progressColor } from "../../constant/dashboardConstant";

// import { Link } from "react-router-dom";
let subSum = [];

const campeignoptionsMt = [
  { value: "default", label: "Default" },
  { value: "costpersale", label: "Cost Per Sale" },
  { value: "costperlead", label: "Cost Per Lead" }
];

const goaloptions = [
  { value: "default", label: "Default" },
  { value: "cost_per_lead", label: "Cost Per Lead" },
  { value: "costpersale", label: "Cost Per Sale" },
  { value: "value_over_spend", label: "Value/spend" }
];

class Dashboard extends React.Component {
  // componentDidMount() {
  //   document.title('Details - 3iD Management - IBEX')
  // }
  constructor(props) {
    super(props);
    this.childValue = React.createRef();
  }
  state = {
    selectedOption: null,
    dropdownOpen1:false,
    goalselectedOption: null,
    selectedDate: new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
    campeignoptions: null,
    loader: false,
    businessList: [],
    model_ids: [],
    businessId: "",
    itemId: "",
    tab: "1",
    accountId: "",
    accountType: "",
    campaignId: "",
    series: [70],
    series2: [71],
    modal: false,
    edit: false,
    clmodal: false,
    plusmodal: false,
    popoverOpen: false,
    popOverItem: {},
    isShown: false,
    token: "",
    order: "ascend",
    showName: false,
    expandedRows: [],
    expandState: "",
    count: 0,
    last_page: 0,
    page: 0,
    page_size: 0,
    expandAll: false,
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
              color: "#434343",
              fontSize: "12px",
              offsetY: 4
            },
            formatter: function (val, opts) {
              return val;
            }
          }
        }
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
              color: "#434343",
              fontSize: "12px",
              fontWeight: "700",
              offsetY: 4
            },
            formatter: function (val, opts) {
              return val;
            }
          }
        }
      },
      labels: ["data"]
    }
  };

  setPopoverOpen = async item => {
    await this.setState({
      popoverOpen: false
    });
    this.setState({
      popoverOpen: true,
      popOverItem: item,
      itemId: item.model._id
    });
  };
  setPopoverClose = () => {
    this.setState({ popoverOpen: false });
  };
  toggle1 = () => {
    this.setState({dropdownOpen1 : !this.state.dropdownOpen1});
   }
  handleMouseHover() {}
  toggle = e => {
    this.setState({ modal: !this.state.modal });
  };
  plustoggle = e => {
    this.setState({ plusmodal: !this.state.plusmodal });
  };
  cltoggle = e => {
    this.setState({ clmodal: !this.state.clmodal });
  };

  goalhandleChange = goalselectedOption => {
    this.setState({ goalselectedOption });
  };
  campeignhandleChange = campeignoptions => {
    this.setState({ campeignoptions });
  };
  showToolTip = () => {};
  async componentDidMount() {
    let params = {};
    params.q = {};
    params.q.month = "03-2021";
    let tmpToken = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    this.props.getUsersApi();
    //support score api
    this.props.getSupporterScores();
    this.setState({ token: tmpToken });
    this.setState({ loader: true });
    await this.summriesApi();
    this.setState({ loader: false });
  }

  summriesApi = async () => {
    let tmpToken = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    let summaries = await this.props.getDashboardSummary(
      tmpToken,
      null,
      null,
      "",
      "",
      new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
      ""
    );
    return this.setBusinessData(summaries);
  };

  setBusinessData = async summaries => {
    if (!summaries) {
      this.setState({ businessList: [] });
      toastr.error("Failed to fetch");
      return false;
    }
    let { count, last_page, page, page_size } = summaries.pagination;
    this.setState({
      count,
      last_page,
      page,
      page_size
    });
    if (summaries.results.length) {
      let dashboardData = summaries.results;
      let eachBusiness = [];
      for (let i = 0; i < dashboardData.length; i++) {
        eachBusiness.push([dashboardData[i]]);
      }
      this.setState({ businessList: eachBusiness });
      return true;
    }
  };

  spendDiff = metrics => {
    let current = Math.ceil(metrics.spend_total);
    let target = Math.ceil(metrics.planned_spend);
    let diff = ((current - target) / target) * 100;
    if (isNaN(diff)) {
      return null;
    }
    return `${Math.ceil(diff)}%`;
  };

  yesterDaySpendDiff = metrics => {
    let current = Math.ceil(metrics.spend);
    let target = Math.ceil(metrics.pace);
    let diff = ((current - target) / target) * 100;
    if (isNaN(diff)) {
      return null;
    }
    return `${Math.ceil(diff)}%`;
  };

  // for displaying goal_type data
  goal_type = props => {
    if (props === "value_over_spend") {
      return "Rev/Cost";
    }
    if (props === "cost_per_sale") {
      return "Sales";
    }
    if (props === "cost_per_lead") {
      return "Leads";
    }
    return "Leads";
  };
  // for displaying goal_type data for tooltip
  goal_type_tooltip = (props, data) => {
    if (props === "value_over_spend") {
      return `As of yesterday the Revenue is ${signPrice(Math.ceil(data))}`;
    }
    if (props === "cost_per_sale") {
      return `As of yesterday we had ${signPrice(Math.ceil(data))} Sales`;
    }
    if (props === "cost_per_lead") {
      return `As of yesterday we had ${signPrice(Math.ceil(data))} Leads`;
    } else return "";
  };

  // for displaying goal_type data for tooltip target (Performance column   ,3rd cell )
  goal_type_tooltipForTarget = (props, data) => {
    if (props === "value_over_spend") {
      return `Revenue/Cost target is ${Math.ceil(data).toFixed(2)}`;
    }
    if (props === "cost_per_sale") {
      return `Cost target is ${numPrice(Math.ceil(data))} per Sale`;
    }
    if (props === "cost_per_lead") {
      return `Cost target is ${numPrice(Math.ceil(data))} per Lead`;
    } else return "";
  };

  getPerformance = (props, data) => {
    if (props === "value_over_spend") {
      return Math.ceil(data).toFixed(2);
    }
    if (props === "cost_per_sale") {
      return numPrice(Math.ceil(data));
    }
    if (props === "cost_per_lead") {
      return numPrice(Math.ceil(data));
    }
  };

  getPerformanceCurrent = (props, data) => {
    if (props === "value_over_spend") {
      return Math.ceil(data).toFixed(2);
    }
    if (props === "cost_per_sale") {
      // return `$ ${data.toFixed(2)}`;
      return numPrice(data);
    }
    if (props === "cost_per_lead") {
      // return numPrice(Math.ceil(data));
      return `${signPrice(data)}`;
    }
  };
  // for displaying goal_type data for tooltip current(Performance column   ,4th cell )
  goal_type_tooltipForCurrentCell = (props, data) => {
    if (props === "value_over_spend") {
      return `As of yesterday Revenue / Cost is ${data}`;
    }
    if (props === "cost_per_sale") {
      return `As of yesterday $${data} per Sale`;
    }
    if (props === "cost_per_lead") {
      return `As of yesterday $${data} per Lead`;
    } else return "";
  };

  handleChange = async selectedOption => {
    // this.setState({ selectedOption });
    // params (tokenData, q, businessId,sort,orderKey ,month,manager_id)
    this.setState({ loader: true });
    let summaries = await this.props.getDashboardSummary(
      this.state.token,
      null,
      null,
      "",
      "",
      selectedOption.value,
      ""
    );
    this.setState({ selectedDate: selectedOption.value });
    this.setBusinessData(summaries);
    this.setState({ loader: false });
  };
  handleChangeUser = async e => {
    if (e && e.value) {
      this.setState({ loader: true });
      // params (tokenData, q, businessId,sort,orderKey ,month,manager_id)
      let summaries = await this.props.getDashboardSummary(
        this.state.token,
        null,
        null,
        "",
        "",
        new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
        e.value
      );
      this.setBusinessData(summaries);
      this.setState({ loader: false });
    } else {
      this.setState({ loader: true });
      let summaries = await this.props.getDashboardSummary(
        this.state.token,
        null,
        null,
        "",
        "",
        new Date().getFullYear() + "-" + (new Date().getMonth() + 1)
      );
      this.setBusinessData(summaries);
      this.setState({ loader: false });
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
  actionClicked = (model_type, model) => {
    console.log(model);
    if (model_type === "business") {
      this.setState({ businessId: model._id });
      return this.toggle();
    }
    if (model_type === "account") {
      this.setState({
        accountId: model._id,
        accountType: model.type,
        edit: false
      });
      return this.plustoggle();
    }
    if (model_type === "campaign_group") {
      this.setState({
        edit: true,
        accountId: model.account,
        accountType: model.type,
        campaignId: model._id
      });
      return this.plustoggle();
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
  getActionIcon = model_type => {
    if (model_type === "business") {
      return ComonIcons.edit_lt;
    }
    if (model_type === "account") {
      return ComonIcons.plus_with_cover;
    }
    if (model_type === "campaign_group") {
      return ComonIcons.edit_lt;
    } else {
      return ComonIcons.edit_lt;
    }
  };
  getRowClass = (index, model_type) => {
    if (index === 0) {
      return "main-tr";
    }
    if (model_type === "business") {
      return "sub-tr";
    }
    if (model_type === "account") {
      // return "second-lvl";
      return "sub-tr second-lvl";
    }
    if (model_type === "campaign_group") {
      return "sub-tr last-lvl";
    }
  };
  chevronClicked = async (item, parent_index, child_index) => {
    if (item.sub_summaries) {
      let subSummaries = item.sub_summaries;
      let summaries = this.state.businessList[parent_index];
      let summariesAvailable = summaries.filter(i =>
        subSummaries.some(s => s.model._id === i.model._id)
      );
      if (summariesAvailable.length) {
        //remove subSummaries
        summaries[child_index].selected = false;
        let afterRemove =
          child_index === 0
            ? summaries.splice(child_index + 1)
            : summaries.splice(child_index + 1, summariesAvailable.length);
        this.setState({
          businessList: [
            ...this.state.businessList.map((itm, idx) => {
              if (idx === parent_index) {
                return [...summaries];
              }
              return itm;
            })
          ]
        });
        let modelIds = [this.state.model_ids];
        for (let s = 0; s < summariesAvailable.length; s++) {
          modelIds = summariesAvailable[s].model._id;
        }
        this.setState({ model_ids: modelIds });
        return true;
      } else {
        summaries[child_index].selected = true;
        if (!subSummaries.length) return false;
        for (let s = 0; s < subSummaries.length; s++) {
          let type = subSummaries[s].model.type;
          let model_type = subSummaries[s].model_type;
          if (
            model_type === "account" &&
            (type === "analytics" || type === "merchant")
          ) {
            subSummaries.splice(s, 1);
          }
        }
        let addItem = summaries.splice(child_index + 1, 0, ...subSummaries);
        this.setState({
          businessList: [
            ...this.state.businessList.map((itm, idx) => {
              if (idx === parent_index) {
                return [...summaries];
              }
              return itm;
            })
          ]
        });
      }
    }
  };
  expandAllClicked = async () => {
    await this.setState({
      expandAll: !this.state.expandAll
    });
    let allsummries = this.props.dashboardData.results;
    let eachSummaries = [];
    if (!this.state.expandAll) {
      for (let i = 0; i < allsummries.length; i++) {
        eachSummaries.push([allsummries[i]]);
      }
      this.setState({ businessList: eachSummaries });
      return true;
    }
    for (let i = 0; i < allsummries.length; i++) {
      let subSumm = this.getSubSummaries(allsummries[i]);
      subSum = [];
      let customSumm = [allsummries[i], ...subSumm];
      eachSummaries.push(customSumm);
    }
    await this.setState({ businessList: eachSummaries });
  };

  getSubSummaries = item => {
    if (item.hasOwnProperty("sub_summaries")) {
      for (let i = item.sub_summaries.length - 1; i >= 0; i--) {
        let type = item.sub_summaries[i].model.type;
        let model_type = item.sub_summaries[i].model_type;
        if (
          model_type === "account" &&
          (type === "analytics" || type === "merchant")
        ) {
        }
        this.getSubSummaries(item.sub_summaries[i]);
        subSum.unshift(item.sub_summaries[i]);
      }
      const uniqueAddresses = Array.from(
        new Set(subSum.map(a => a.model._id))
      ).map(id => {
        return subSum.find(a => a.model._id === id);
      });
      return uniqueAddresses;
    }
    subSum.unshift(item);
  };

  render() {
    // const bsname = JSON.parse(localStorage.getItem("oneBusiness")).name;
    const { selectedOption } = this.state;
    const { optionsManagerctl } = this.state;
    const { goalselectedOption } = this.state;
    const { campeignoptions } = this.state;
    const { dashboardData, users, scores } = this.props;

    let usersSelect = users.map(i => {
      return {
        value: i._id,
        label: (
          <div className="input-with-image" key={i._id}>
            <div className="img-wrapper" style={{}}>
              <img
                src={
                  i.image_small
                    ? `${API_ROOT_IP}/media/${i.image_small}`
                    : userImg
                }
                // src={userImg}
                alt="1233"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            {i.first_name + " " + i.last_name}
          </div>
        )
      };
    });

    let newScores = [];
    if (users && scores && scores.payload) {
      users.forEach(e1 =>
        scores.payload.forEach(e2 => {
          if (e1._id === e2.user_id) {
            newScores.push({
              score: e2.score,
              image: e1.image_small,
              name: e1.first_name + " " + e1.last_name,
              id: e1._id
            });
          }
        })
      );
    }
    // for getting month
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
          data.toLocaleDateString("en-US", { year: "numeric" }) +
          "-" +
          parseInt(data.getMonth() + parseInt(1)),
        label:
          months[data.getMonth()] +
          " " +
          data.toLocaleDateString("en-US", { year: "numeric" })
      });
    }
    return (
      <div className="dashboard-wrapper dashboard-section details-wrapper">
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>Dashboard - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <Card className="mb-0">
          <CardBody className>
            {/* <DashBoardHeader /> */}
            <div className="search-filter-wrapper">
              <div className="filter-inner-wrapper d-inline-flex align-items-start justify-content-between w-100">
                <div className="user-manager">
                  <div className="welcome-block">
                    <h5 className="mb-0 color-45">Hi </h5>
                  </div>
                  <div className="manager-select-wrapper">
                    <div className="custom-arrow-hide manager-select">
                      <Select
                        className="React flex-fill common-placeholder only-bootom-border"
                        classNamePrefix="select"
                        name="color"
                        // value={usersSelect}
                        // value={optionsManagerctl}
                        onChange={e => {
                          this.handleChangeUser(e);
                        }}
                        options={usersSelect}
                        isClearable={true}
                        placeholder="Select Manager"
                      />
                    </div>
                  </div>
                </div>
                <div className="manager-progress">
                  <ul className="manager-progress-wrapper-block">
                    {newScores && newScores.length > 0
                      ? newScores.map((item, idx) => (
                          <li
                            className="element"
                            key={item._id}
                            data-tip={item.name}
                          >
                            <div className="manager-image-block">
                              <img
                                // src={userImg}
                                src={
                                  item
                                    ? `${API_ROOT_IP}/media/${item.image}`
                                    : userImg
                                }
                                className="manager-img img-fluid"
                                alt="manager-image"
                              />
                            </div>
                            <div
                              className="apex-wrapper"
                              style={{ width: "11 0px" }}
                            >
                              <ReactApexChart
                                options={this.state.options}
                                series={item ? [item.score] : 0}
                                // series={this.state.series}
                                type="radialBar"
                              />
                            </div>

                            <ReactTooltip />
                          </li>
                        ))
                      : ""}
                  </ul>
                </div>
                <div className="month-selector">
                  <div className="custom-arrow-hide">
                    <Select
                      className="React flex-fill"
                      classNamePrefix="select"
                      name="color"
                      // value={selectedOption}
                      onChange={this.handleChange}
                      options={monthsData}
                      placeholder="Month"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="app-table comon-budget-table mt-25 horizontal-responsive-table">
              <Table bordered responsive className="businessinfo-tbl">
                <thead>
                  <tr
                    className="fisrt-row-th"
                    style={{ background: "#f2f2f2" }}
                  >
                    <th className="center-align business-name-column">
                      <div className="d-inline-flex search-table-data">
                        <FormGroup className="mb-0">
                          <Input
                            type="text"
                            name="name"
                            id="businessname"
                            placeholder="Search"
                            onChange={async e => {
                              this.setState({ loader: true });
                              let summaries = await this.props.getDashboardSummary(
                                this.state.token,
                                e.target.value,
                                null
                              );
                              this.setBusinessData(summaries);
                              this.setState({ loader: false });
                            }}
                          ></Input>
                          <div className="search-icon">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="#434343"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M5.28455 0C2.37073 0 0 2.37073 0 5.28455C0 8.19853 2.37073 10.5691 5.28455 10.5691C8.19853 10.5691 10.5691 8.19853 10.5691 5.28455C10.5691 2.37073 8.19853 0 5.28455 0ZM5.28455 9.59351C2.90862 9.59351 0.97561 7.6605 0.97561 5.28457C0.97561 2.90864 2.90862 0.975609 5.28455 0.975609C7.66048 0.975609 9.59349 2.90862 9.59349 5.28455C9.59349 7.66048 7.66048 9.59351 5.28455 9.59351Z"
                                fill="#434343"
                              />
                              <path
                                d="M11.857 11.1672L9.06023 8.37047C8.86966 8.1799 8.56104 8.1799 8.37047 8.37047C8.1799 8.56087 8.1799 8.86983 8.37047 9.06023L11.1672 11.857C11.2625 11.9523 11.3872 11.9999 11.5121 11.9999C11.6368 11.9999 11.7617 11.9523 11.857 11.857C12.0476 11.6666 12.0476 11.3576 11.857 11.1672Z"
                                fill="#434343"
                              />
                            </svg>
                          </div>
                        </FormGroup>
                      </div>
                    </th>
                    {/* <th className="text-center common-clm monthly-budget-clm span-2 hide-border"></th> */}
                    <th
                      className="text-center common-clm first monthly-budget-clm span-1"
                      colspan="2"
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
                      className=" text-center common-clm text-main-primary"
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
                        <div className="block-2 d-inline-flex align-items-center">
                          <label className="react-toggle-wrapper d-inline-flex align-middle">
                            <Toggle
                              checked={this.state.expandAll}
                              onChange={() => this.expandAllClicked()}
                            />
                          </label>
                          <div className="">
                            <h6 className="mb-0">Expand All</h6>
                          </div>
                        </div>
                      </div>
                    </th>
                    <th className="text-center common-clm monthly-budget-clm  span-2 value-round-column">
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });

                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "budget"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        <span className="sorting-arrow left fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>{" "}
                        {ComonIcons.goal}
                      </span>
                    </th>
                    <th className="text-center common-clm monthly-budget-clm span-1">
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "spend_total"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        Current Spend
                        <span className="sorting-arrow fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>
                      </span>
                    </th>
                    {/* daily spend  column start */}
                    <th className="text-center common-clm daily-spend-clm span-2 value-round-column">
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "pace"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        {" "}
                        <span className="sorting-arrow left fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>
                        {ComonIcons.goal}
                      </span>
                    </th>
                    <th className="text-center common-clm  daily-spend-clm span-1">
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "spend_yesterday"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        <span className="sorting-arrow left fade-in-custom">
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
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });

                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "goal"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        <span className="sorting-arrow left fade-in-custom">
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
                      className="text-center common-clm action-clm checked-clm value-round-column c-pointer"
                      data-tip="Tasks"
                    >
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "task_count"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        {" "}
                        {ComonIcons.checked_lt}
                        <span className="sorting-arrow fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>
                      </span>
                    </th>
                    <th
                      className="text-center common-clm action-clm search-bucket span-2 c-pointer"
                      data-tip="SQR"
                    >
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "sqr_progress"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        {ComonIcons.serach_with_bucket_lt}

                        <span className="sorting-arrow fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>
                      </span>
                    </th>
                    <th
                      className="text-center common-clm  action-clm cart-bucket span-1 c-pointer"
                      data-tip="Setup"
                    >
                      <span
                        className="position-relative"
                        onClick={async e => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "ad_extensions_progress"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
                        {ComonIcons.setting_lt}
                      </span>
                    </th>{" "}
                    <th
                      className="text-center common-clm  action-clm setting-clm span-1 c-pointer"
                      data-tip="Merchant Center"
                    >
                      <span className="position-relative">
                        {ComonIcons.cart_lt}

                        <span className="sorting-arrow fade-in-custom">
                          {ComonIcons.ArrowTableDown}
                        </span>
                      </span>
                    </th>
                    <th
                      className="text-center common-clm action-clm speedometer value-round-column"
                      data-tip="Score"
                    >
                      <span
                        className="position-relative"
                        onClick={async () => {
                          if (
                            this.state.sort === "ascend" ||
                            !this.state.sort
                          ) {
                            this.setState({
                              sort: "descend"
                            });
                          } else {
                            this.setState({
                              sort: "ascend"
                            });
                          }
                          this.setState({ loader: true });
                          let summaries = await this.props.getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            !this.state.sort ? "ascend" : this.state.sort,
                            "score"
                          );
                          this.setBusinessData(summaries);
                          this.setState({ loader: false });
                        }}
                      >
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
                  {this.state.loader ? (
                    <TableLoader loader={this.state.loader} />
                  ) : (
                    this.state.businessList.map((itm, idx) => {
                      return itm.map((item, index) => {
                        return (
                          <>
                            <tr
                              key={item.model._id}
                              className={this.getRowClass(
                                index,
                                item.model_type
                              )}
                            >
                              <td className="center-align business-name-column">
                                <div className="d-flex align-items-center">
                                  {item.sub_summaries &&
                                  item.sub_summaries.length ? (
                                    <span className="d-inline-flex">
                                      {item.selected ? (
                                        <span
                                          className="cursor-pointer"
                                          onClick={() =>
                                            this.chevronClicked(
                                              item,
                                              idx,
                                              index
                                            )
                                          }
                                        >
                                          {ComonIcons.Newchevdown}
                                        </span>
                                      ) : (
                                        <span
                                          className="left-rotate cursor-pointer"
                                          onClick={() =>
                                            this.chevronClicked(
                                              item,
                                              idx,
                                              index
                                            )
                                          }
                                        >
                                          {ComonIcons.Newchevdown}
                                        </span>
                                      )}
                                    </span>
                                  ) : (
                                    <span className="" style={{ opacity: "0" }}>
                                      {ComonIcons.Newchevdown}
                                    </span>
                                  )}
                                  <span className="d-inline-flex user-image-dashboard">
                                    <BusinessName_clm
                                      bi_cls="main"
                                      ac_block={
                                        item.model_type === "business"
                                          ? ""
                                          : "d-none"
                                      }
                                      plus_block={
                                        item.model_type === "account"
                                          ? ""
                                          : "d-none"
                                      }
                                      edit_block={
                                        item.model_type === "campaign_group"
                                          ? ""
                                          : "d-none"
                                      }
                                      actionIcon={this.getActionIcon(
                                        item.model_type
                                      )}
                                      // actionIconClick={this.toggle}
                                      soacialIcons={
                                        item.model_type === "account"
                                          ? this.getSocialIcon(item.model.type)
                                          : ""
                                      }
                                      actionIconClick={() =>
                                        this.actionClicked(
                                          item.model_type,
                                          item.model
                                        )
                                      }
                                      modelType={item.model_type}
                                      data={
                                        item && item.model ? item.model : ""
                                      }
                                      route={
                                        item && item.model_type === "business"
                                          ? () => {
                                              this.props.setBusinessId(
                                                item.model._id
                                              );
                                              localStorage.setItem(
                                                "oneBusiness",
                                                JSON.stringify(item.model)
                                              );
                                              this.props.setOneBusiness(
                                                item.model
                                              );
                                              history.push(
                                                `/businesses/${item.model._id}/details`
                                              );
                                            }
                                          : null
                                      }
                                    />
                                    {/* {item && item.model_type === "business" ? (
                                    <Link
                                      to={`/businesses/${item.model._id}/details`}
                                    >
                                      <BusinessName_clm
                                        bi_cls="main"
                                        ac_block=""
                                        plus_block="d-none"
                                        toggle={this.toggle}
                                        data={
                                          item && item.model ? item.model : ""
                                        }
                                      />
                                    </Link>
                                  ) : (
                                    <BusinessName_clm
                                      bi_cls="main"
                                      ac_block={
                                        item.model_type === "business"
                                          ? ""
                                          : "d-none"
                                      }
                                      plus_block={
                                        item.model_type === "account"
                                          ? ""
                                          : "d-none"
                                      }
                                      edit_block={
                                        item.model_type === "campaign_group"
                                          ? ""
                                          : "d-none"
                                      }
                                      actionIcon={this.getActionIcon(
                                        item.model_type
                                      )}
                                      // actionIconClick={this.toggle}
                                      soacialIcons={
                                        item.model_type === "campaign_group"
                                          ? ComonIcons.facebook
                                          : ""
                                      }
                                      actionIconClick={this.plustoggle}
                                      data={
                                        item && item.model ? item.model : ""
                                      }
                                    />
                                  )} */}
                                  </span>
                                </div>
                              </td>
                              <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
                                <Value_round_column
                                  // customClass={
                                  //   item.model_type === "business"
                                  //     ? this.getCustomClass(
                                  //         item.budget.budget_confirmed_at
                                  //       )
                                  //     : "d-none"
                                  // }
                                  name="budget"
                                  budget={item.budget}
                                  modelType={item.model_type}
                                  confirmClick={e =>
                                    confirm("confirm", item.budget._id)
                                  }
                                  valueClass="nrm"
                                  value={
                                    item && item.budget
                                      ? signPrice(item.budget.budget)
                                      : ""
                                  }
                                />
                              </td>
                              <td className="common-clm monthly-budget-clm span-1">
                                <div className="progress-bar-wrapper">
                                  <div
                                    className="progress-bar-block d-flex align-items-center"
                                    data-tip={`Total Spend : $ ${Math.ceil(
                                      item.metrics.spend_total -
                                        item.metrics.spend
                                    )}`}
                                  >
                                    <Progress
                                      className={progressColor(
                                        item.budget.budget,
                                        Math.ceil(
                                          item.metrics_yesterday.spend_total
                                        ),
                                        Math.ceil(
                                          item.metrics_yesterday.planned_spend
                                        )
                                      )}
                                      value={
                                        item && item.metrics
                                          ? (
                                              (item.metrics.spend_total /
                                                item.budget.budget) *
                                              100
                                            ).toFixed(1)
                                          : ""
                                      }
                                    />
                                    <span className="percentage">
                                      {item && item.metrics
                                        ? isNaN(
                                            (
                                              (item.metrics.spend_total /
                                                item.budget.budget) *
                                              100
                                            ).toFixed(1)
                                          ) ||
                                          !isFinite(
                                            (
                                              (item.metrics.spend_total /
                                                item.budget.budget) *
                                              100
                                            ).toFixed(1)
                                          )
                                          ? null
                                          : (
                                              (item.metrics.spend_total /
                                                item.budget.budget) *
                                              100
                                            ).toFixed(1)
                                        : 0}
                                      %
                                    </span>
                                    <div className="value-blk">
                                      {item && item.metrics
                                        ? signPrice(
                                            Math.ceil(
                                              item.metrics.spend_total -
                                                item.metrics.spend
                                            )
                                          )
                                        : ""}
                                    </div>
                                    <div className="increase-value red">
                                      {item.model_type === "campaign_group"
                                        ? null
                                        : this.spendDiff(item.metrics)}
                                    </div>
                                    <div className="decrease-value red">
                                      {this.spendDiff(item.metrics_yesterday)}
                                    </div>
                                    <ReactTooltip />
                                  </div>
                                </div>
                              </td>
                              <td
                                className="text-center common-clm daily-spend-clm span-2 value-round-column"
                                data-tip={`Yesterday Pace : ${signPrice(
                                  Math.ceil(item.metrics.pace)
                                )}`}
                              >
                                <Value_round_column
                                  customClass="d-none"
                                  valueClass="ib-tx-fifth"
                                  value={
                                    item && item.metrics
                                      ? signPrice(Math.ceil(item.metrics.pace))
                                      : ""
                                  }
                                />
                                <ReactTooltip />
                              </td>
                              <td
                                className="text-center common-clm  daily-spend-clm span-1"
                                data-tip={`Today Spend :  ${signPrice(
                                  Math.ceil(item.metrics_yesterday.spend)
                                )}`}
                              >
                                <div className="position-relative">
                                  <div className="value-blk">
                                    {item && item.metrics_yesterday
                                      ? signPrice(
                                          Math.ceil(
                                            item.metrics_yesterday.spend
                                          )
                                        )
                                      : ""}
                                  </div>
                                  <div className="increase-value red">
                                    {item.model_type === "campaign_group"
                                      ? null
                                      : this.yesterDaySpendDiff(item.metrics)}
                                  </div>
                                  <div className="decrease-value red">
                                    {" "}
                                    {this.yesterDaySpendDiff(
                                      item.metrics_yesterday
                                    )}
                                  </div>
                                </div>
                                <ReactTooltip />
                              </td>
                              <td className="text-center common-clm  performance-clm span-1">
                                {item &&
                                item.budget.goal_type &&
                                item.model_type !== "business_group"
                                  ? this.goal_type(item.budget.goal_type)
                                  : item.budget.goal_type === null &&
                                    item.model_type !== "business_group"
                                  ? "Leads"
                                  : ""}
                              </td>
                              <td
                                className="text-center common-clm  performance-clm span-2"
                                data-tip={this.goal_type_tooltip(
                                  item.budget.goal_type,
                                  item.metrics_yesterday.results
                                )}
                              >
                                <span>
                                  {item &&
                                  item.metrics &&
                                  item.model_type !== "business_group"
                                    ? signPrice(Math.ceil(item.metrics.results))
                                    : ""}
                                </span>
                                <ReactTooltip />
                              </td>
                              <td
                                className="text-center common-clm performance-clm span-3 value-round-column"
                                data-tip={this.goal_type_tooltipForTarget(
                                  item.budget.goal_type,
                                  item.budget.goal_value
                                )}
                              >
                                <Value_round_column
                                  ref={this.childValue}
                                  // customClass={
                                  //   item.model_type === "business"
                                  //     ? this.getCustomClass(
                                  //         item.budget.goal_confirmed_at
                                  //       )
                                  //     : `d-none`
                                  // }
                                  name="goal"
                                  budget={item.budget}
                                  modelType={item.model_type}
                                  confirmClick={e =>
                                    confirm("confirm_goal", item.budget._id)
                                  }
                                  valueClass="ib-tx-fifth w-auto"
                                  value={
                                    item &&
                                    item.budget &&
                                    item.model_type !== "business_group"
                                      ? this.getPerformance(
                                          item.budget.goal_type,
                                          item.budget.goal_value
                                        )
                                      : ""
                                  }
                                />
                                <ReactTooltip />
                              </td>
                              <td
                                className="text-center common-clm performance-clm span-4 current-column"
                                data-tip={this.goal_type_tooltipForCurrentCell(
                                  item.budget.goal_type,
                                  item.metrics.ratio.toFixed(2)
                                )}
                              >
                                <div className="position-relative">
                                  {item.model_type !== "business_group" ? (
                                    <>
                                      <div class="decrease-value light">
                                        -0%
                                      </div>
                                      <div class="increase-value red">-0%</div>
                                    </>
                                  ) : null}
                                  <span>
                                    {item &&
                                    item.metrics &&
                                    item.model_type !== "business_group"
                                      ? this.getPerformanceCurrent(
                                          item.budget.goal_type,
                                          item.metrics.ratio
                                        )
                                      : ""}
                                  </span>
                                  <ReactTooltip />
                                </div>
                              </td>

                              <td className="text-center common-clm action-clm checked-clm value-round-column">
                                <span
                                  style={{ cursor: "pointer" }}
                                  onClick={() => {
                                    history.push(
                                      `/businesses/${item.model._id}/tasks`
                                    );
                                  }}
                                >
                                  {item && item.model_type === "business"
                                    ? item.task_count
                                    : null}
                                </span>
                              </td>
                              <td className="text-center common-clm action-clm search-bucket  span-2">
                                <div
                                // className="apex-wrapper"
                                // style={{ width: "105px" }}
                                >
                                  <span
                                    onClick={() => {
                                      history.push(
                                        `/businesses/${item.model._id}/sqr`
                                      );
                                    }}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {item && item.model_type === "business" ? (
                                      Math.ceil(item.metrics.sqr_progress) >=
                                      100 ? (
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
                                      ) : Math.ceil(item.metrics.sqr_progress) <
                                        1 ? null : (
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "105px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={[
                                              Math.ceil(
                                                item.metrics.sqr_progress
                                              )
                                            ]}
                                            type="radialBar"
                                          />
                                        </div>
                                      )
                                    ) : null}
                                  </span>
                                </div>
                              </td>
                              <td className="text-center common-clm  action-clm cart-bucket  span-1">
                                {/* <span
                                  // onClick={()=>{
                                  //   history.push('/tasks')
                                  // }}
                                  style={{ cursor: "pointer" }}
                                >
                                  {item
                                    ? Math.ceil(item.metrics.setup_progress)
                                    : 0}
                                </span> */}
                                <div
                                // className="apex-wrapper"
                                // style={{ width: "105px" }}
                                >
                                  <span
                                    onClick={() => {
                                      history.push(
                                        `/businesses/${item.model._id}/setup`
                                      );
                                    }}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {item && item.model_type === "business" ? (
                                      Math.ceil(item.metrics.setup_progress) >=
                                      100 ? (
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
                                      ) : Math.ceil(
                                          item.metrics.setup_progress
                                        ) < 1 ? null : (
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "105px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={[
                                              Math.ceil(
                                                item.metrics.setup_progress
                                              )
                                            ]}
                                            type="radialBar"
                                          />
                                        </div>
                                      )
                                    ) : null}
                                  </span>
                                </div>
                              </td>
                              <td className="text-center common-clm  action-clm setting-clm span-1">
                                <div
                                // className="apex-wrapper"
                                // style={{ width: "105px" }}
                                >
                                  <span
                                    onClick={() => {
                                      history.push(
                                        `/businesses/${item.model._id}/merchant`
                                      );
                                    }}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {item && item.model_type === "business" ? (
                                      Math.ceil(
                                        item.metrics.ad_extensions_progress
                                      ) >= 100 ? (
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
                                      ) : Math.ceil(
                                          item.metrics.ad_extensions_progress
                                        ) < 1 ? null : (
                                        <div
                                          className="apex-wrapper"
                                          style={{ width: "105px" }}
                                        >
                                          <ReactApexChart
                                            options={this.state.options}
                                            series={[
                                              Math.ceil(
                                                item.metrics
                                                  .ad_extensions_progress
                                              )
                                            ]}
                                            type="radialBar"
                                          />
                                        </div>
                                      )
                                    ) : null}
                                  </span>
                                </div>
                              </td>
                              <td className="text-center common-clm action-clm speedometer value-round-column p-0">
                                <div
                                  className="apex-wrapper"
                                  style={{ width: "110px" }}
                                  ref={this.popoverAnchor}
                                  onMouseEnter={() => {
                                    this.setPopoverOpen(item);
                                  }}
                                >
                                  <div
                                    className
                                    id={`controlledPopover${item.model._id}`}
                                    Controlled
                                  >
                                    {item.metrics.score === 0 ? null : (
                                      <ReactApexChart
                                        options={this.state.options2}
                                        series={
                                          item && item.metrics
                                            ? [item.metrics.score]
                                            : 0
                                        }
                                        // series={this.state.series}
                                        type="radialBar"
                                      />
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </>
                        );
                      });
                    })
                  )}
                </tbody>
              </Table>
            </div>

            {this.state.popoverOpen ? (
              <ScorePopOver
                isOpen={this.state.popoverOpen}
                toggle={() => this.setPopoverOpen()}
                item={this.state.popOverItem}
                toggleIn={() => this.setPopoverClose()}
              />
            ) : null}
            <Row className="align-items-center">
              <Col md={5}>
              
              <div className="add-new-business-btn">
                  <div className="d-sm-inline-flex mr-sm-2 align-items-center">
                    <button
                      className="btn btn-tb-export w-auto"
                      type="btn"
                    >
                      <span className="svg-block  ">
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.85258 0.921327L7.85259 6.54966L13.4809 6.54967C13.8407 6.5497 14.1323 6.84134 14.1323 7.20109C14.1323 7.56084 13.8406 7.85251 13.4809 7.85251L7.85259 7.85251L7.85259 13.4808C7.85262 13.8406 7.56095 14.1323 7.20117 14.1323C6.84139 14.1323 6.54975 13.8406 6.54975 13.4808L6.54974 7.8525L0.921407 7.8525C0.561625 7.8525 0.269985 7.56086 0.269984 7.20108C0.269984 7.02118 0.342918 6.85834 0.460777 6.74048C0.578667 6.62259 0.741514 6.54965 0.921405 6.54965L6.54974 6.54966L6.54973 0.921325C6.54973 0.741434 6.62267 0.578588 6.74056 0.460697C6.85845 0.342807 7.0213 0.269873 7.20116 0.269904C7.56094 0.269905 7.85258 0.561545 7.85258 0.921327Z" fill="#888888"/>
                      </svg>
                      </span>
                      <span className=""> Add New Business</span>
                    </button>
                    <Dropdown className="dt-dr" isOpen={this.state.dropdownOpen1} toggle={this.toggle1}>
                      <DropdownToggle
                          tag="div"
                          className="ct-toggle d-inline-flex align-items-center justify-content-center h-100"
                          aria-expanded={this.state.dropdownOpen1}  data-toggle="dropdown"
                        >
                         <svg width="15" height="8" viewBox="0 0 15 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.564 0.180176C14.5069 0.12306 14.4392 0.0777452 14.3647 0.0468292C14.2901 0.0159133 14.2102 0 14.1295 0C14.0488 0 13.9688 0.0159133 13.8943 0.0468292C13.8197 0.0777452 13.752 0.12306 13.695 0.180176L7.37198 6.50317L1.04898 0.180176C0.933739 0.0649392 0.777445 0.000198364 0.614476 0.000198364C0.451507 0.000198364 0.295212 0.0649392 0.179976 0.180176C0.0647392 0.295412 0 0.451708 0 0.614677C0 0.777647 0.0647392 0.933942 0.179976 1.04918L6.93698 7.80618C6.994 7.86329 7.06173 7.90861 7.13629 7.93952C7.21084 7.97044 7.29076 7.98635 7.37148 7.98635C7.45219 7.98635 7.53211 7.97044 7.60666 7.93952C7.68122 7.90861 7.74895 7.86329 7.80598 7.80618L14.563 1.04918C14.6202 0.992217 14.6655 0.924542 14.6965 0.850021C14.7276 0.775501 14.7436 0.695595 14.7436 0.614883C14.7437 0.534172 14.7279 0.454238 14.6971 0.379646C14.6663 0.305055 14.621 0.237269 14.564 0.180176Z" fill="#888888"/>
                          </svg>
                          {/* <ChevronDown size="14" /> */}
                        </DropdownToggle>
                        <DropdownMenu className="add-plus-dropdown">
                            <DropdownItem className="w-100">Add New Business Group</DropdownItem>
                            <DropdownItem className="w-100">View All Business</DropdownItem>
                           </DropdownMenu>
                      </Dropdown>
                  


                  </div>
                </div>
              </Col>
              <Col md={7}>
              
            {this.state.last_page !== 0 ? (
              
              <DashboardPagination
                count={this.state.count}
                last_page={this.state.last_page}
                page={this.state.page}
                page_size={this.state.page_size}
                getPage={async page => {
                  let tmpToken = JSON.parse(
                    localStorage.getItem("LOCAL_STORAGE_TOKEN")
                  );
                  this.setState({ loader: true });
                  let summaries = await this.props.getDashboardSummary(
                    tmpToken,
                    null,
                    null,
                    "",
                    "",
                    new Date().getFullYear() +
                      "-" +
                      (new Date().getMonth() + 1),
                    "",
                    page
                  );
                  await this.setBusinessData(summaries);
                  this.setState({ loader: false });
                }}
              />
            ) : null}
            </Col>
            </Row>
          </CardBody>
        </Card>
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
            // currentTab={tab => this.setState({tab})}
            // tab={this.state.tab}
          />
        ) : null}
        {/* {this.state.popoverOpen ? (
          <ScorePopOver
            isOpen={this.state.popoverOpen}
            toggle={() => this.setPopoverOpen()}
            item={this.state.popOverItem}
            toggleIn={() => this.setPopoverClose()}
          />
        ) : null} */}
        {this.state.modal ? (
          <ChannelBudget
            isOpen={this.state.modal}
            toggle={this.toggle}
            selectedDate={this.state.selectedDate}
            businessId={this.state.businessId}
            budgetSaved={e => (e === "Success" ? this.summriesApi() : null)}
          />
        ) : null}
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    dashboardData: state.dashboard.dashboardData,
    users: state.users.users,
    scores: state.dashboard.scores,
    tableLoader: state.loader?.tableLoader
  };
};
export default connect(mapStateToProps, {
  getSummariesApi,
  getUsersApi,
  getSupporterScores,
  setBusinessId,
  setOneBusiness,
  getDashboardSummary,
  setTableLoader
})(Dashboard);
