import React, { memo, useMemo } from "react";
import { Card, CardBody, Table, FormGroup, Input, Progress } from "reactstrap";
import Toggle from "react-toggle";
import { connect } from "react-redux";
import {
  getSummariesApi,
  getSupporterScores,
  getDashboardSummary
} from "../../redux/actions/apiAction/summariesApi";
import { confirm } from "../../redux/actions/apiAction/dashBoardApi";
import { setBusinessId, setOneBusiness } from "../../redux/actions";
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
import CollapseRow from "../../components/Dashboard/CollapseRow";
import Summries from "../../components/Dashboard/Summries";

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

class Dashboard extends React.PureComponent {
  // componentDidMount() {
  //   document.title('Details - 3iD Management - IBEX')
  // }
  constructor(props) {
    super(props);
    this.childValue = React.createRef();
  }
  state = {
    selectedOption: null,
    goalselectedOption: null,
    selectedDate: new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
    campeignoptions: null,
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
              fontSize: "10px",
              offsetY: 3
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

  handleMouseHover() {
    console.log("called");
  }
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
  showToolTip = () => {
    console.log("shw");
  };
  async componentDidMount() {
    let params = {};
    params.q = {};
    params.q.month = "03-2021";
    let tmpToken = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));
    // params (tokenData, q, businessId,sort,orderKey ,month,manager_id)
    // console.log(new Date().getMonth()+1-new Date().getFullYear());
    this.props.getUsersApi();
    //support score api
    this.props.getSupporterScores();
    this.setState({ token: tmpToken });
    this.summriesApi();
  }

  summriesApi = async () => {
    let tmpToken = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));
    let summaries = await getDashboardSummary(
      tmpToken,
      null,
      null,
      "",
      "",
      new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
      ""
    );
    this.setBusinessData(summaries);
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
    }
  };

  spendDiff = memo(metrics => {
    let current = Math.ceil(metrics.spend_total);
    let target = Math.ceil(metrics.planned_spend);
    let diff = ((current - target) / target) * 100;
    if (isNaN(diff)) {
      return null;
    }
    return `${Math.ceil(diff)}%`;
  });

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
    let summaries = await getDashboardSummary(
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
  };
  handleChangeUser = async e => {
    if (e && e.value) {
      // params (tokenData, q, businessId,sort,orderKey ,month,manager_id)
      let summaries = await getDashboardSummary(
        this.state.token,
        null,
        null,
        "",
        "",
        new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
        e.value
      );
      this.setBusinessData(summaries);
    } else {
      let summaries = await getDashboardSummary(
        this.state.token,
        null,
        null,
        "",
        "",
        new Date().getFullYear() + "-" + (new Date().getMonth() + 1)
      );
      this.setBusinessData(summaries);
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
    let allsummries = this.props.dashboardData.results;
    let eachSummaries = [];
    if (this.state.expandAll) {
      for (let i = 0; i < allsummries.length; i++) {
        eachSummaries.push([allsummries[i]]);
      }
      this.setState({
        businessList: eachSummaries,
        expandAll: !this.state.expandAll
      });
      return true;
    }
    for (let i = 0; i < allsummries.length; i++) {
      let subSumm = this.getSubSummaries(allsummries[i]);
      subSum = [];
      let customSumm = [allsummries[i], ...subSumm];
      eachSummaries.push(customSumm);
    }
    this.setState({ businessList: eachSummaries });
    this.setState({
      expandAll: !this.state.expandAll
    });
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
          continue;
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
          <div className="input-with-image">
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
          "-" +
          data.toLocaleDateString("en-US", { year: "numeric" })
      });
    }
    return (
      <div className="dashboard-wrapper details-wrapper">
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
                            key={idx}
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
                              style={{ width: "100px" }}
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
            <div className="app-table comon-budget-table mt-2 horizontal-responsive-table">
              <Table bordered responsive className="businessinfo-tbl">
                <thead>
                  <tr className="" style={{ background: "#f2f2f2" }}>
                    <th className="center-align business-name-column">
                      <div className="d-inline-flex search-table-data">
                        <FormGroup className="mb-0">
                          <Input
                            type="text"
                            name="name"
                            id="businessname"
                            placeholder="Search here"
                            onChange={async e => {
                              let summaries = await getDashboardSummary(
                                this.state.token,
                                e.target.value,
                                null
                              );
                              this.setBusinessData(summaries);
                            }}
                          ></Input>
                          <div className="search-icon">{ComonIcons.Search}</div>
                        </FormGroup>
                      </div>
                    </th>
                    <th className="text-center common-clm monthly-budget-clm span-2 hide-border"></th>
                    <th className="text-center common-clm first monthly-budget-clm span-1">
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
                    <th className=" text-center common-clm" colSpan="5">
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "budget"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "spend_total"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        Current Spend
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "pace"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "spend_yesterday"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
                        </span>
                        Yday
                      </span>
                    </th>{" "}
                    {/* daily spend column end */}
                    <th className="text-center common-clm  performance-clm span-1">
                      Type
                    </th>{" "}
                    <th className="text-center common-clm  performance-clm span-2">
                      Result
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "goal"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "task_count"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        {" "}
                        {ComonIcons.checked_lt}
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "sqr_progress"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        {ComonIcons.serach_with_bucket_lt}
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            this.state.sort,
                            "ad_extensions_progress"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        {ComonIcons.setting_lt}
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
                        </span>
                      </span>
                    </th>{" "}
                    <th
                      className="text-center common-clm  action-clm setting-clm span-1 c-pointer"
                      data-tip="Merchant Center"
                    >
                      {ComonIcons.cart_lt}
                    </th>
                    <th className="text-center common-clm action-clm speedometer value-round-column">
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
                          let summaries = await getDashboardSummary(
                            this.state.token,
                            null,
                            null,
                            !this.state.sort ? "ascend" : this.state.sort,
                            "score"
                          );
                          this.setBusinessData(summaries);
                        }}
                      >
                        {ComonIcons.speedometer}
                        <span className="sorting-arrow fade-in-custom">
                          <ArrowDown />
                          {/* <ArrowUp/> */}
                        </span>
                      </span>
                    </th>
                    {/*action column end */}
                  </tr>
                </thead>
                <tbody>
                  {this.props.tableLoader ? (
                    <TableLoader />
                  ) : (
                    // <CollapseRow
                    //   summaries={this.state.businessList}
                    //   cevronClicked={(item, idx, index) =>
                    //     this.chevronClicked(item, idx, index)
                    //   }
                    // />
                    <Summries
                      summaries={this.state.businessList}
                      cevronClicked={(item, idx, index) =>
                        this.chevronClicked(item, idx, index)
                      }
                    />
                  )}
                </tbody>
              </Table>
            </div>
            {/* <div className="d-flex justify-content-end">
              <div className="btn-group ">
                <div className="text-right mt-2">
                  <div className="d-sm-inline-flex mr-sm-2">
                    <button
                      className="btn btn-tb-export green w-auto"
                      type="btn"
                    >
                      {ComonIcons.xlcs}{" "}
                      <span className="ml-1">Bidding Report</span>
                    </button>
                  </div>
                  <div className="d-sm-inline-flex">
                    <button
                      className="btn btn-tb-export green w-auto"
                      type="btn"
                    >
                      {ComonIcons.xlcs}{" "}
                      <span className="ml-1">Device Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          */}
            {this.state.popoverOpen ? (
              <ScorePopOver
                isOpen={this.state.popoverOpen}
                toggle={() => this.setPopoverOpen()}
                item={this.state.popOverItem}
                toggleIn={() => this.setPopoverClose()}
              />
            ) : null}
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
                  let summaries = await getDashboardSummary(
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
                }}
              />
            ) : null}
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
  setOneBusiness
})(Dashboard);
