import React from "react";
import {
  Col,
  Row,
  FormGroup,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  Button,
  ButtonGroup,
  TabContent,
  CustomInput,
  TabPane
} from "reactstrap";
import Select from "react-select";
import { ChevronRight, ChevronLeft, Check, Square } from "react-feather";
import Checkbox from "../@vuexy/checkbox/CheckboxesVuexy";
import { ComonIcons } from "../../contents/commonIcons";
import facebookAds from "../../assets/img/svg/facebook-ads-seeklogo.svg";
import bingAds from "../../assets/img/svg/bing-ads-seeklogo.svg";
import googleAds from "../../assets/img/svg/googleAds.svg";
import { signNum } from "../../validation/numberValidation";

//api actions
import {
  budgetMax,
  getCampaign,
  createCampaign,
  getCampaignById,
  deleteCampaign,
  updateCampaign
} from "../../redux/actions/apiAction/dashBoardApi";
import { connect } from "react-redux";
import { syncApi } from "../../redux/actions/apiAction";
import { toastr } from "react-redux-toastr";
import { validateNum } from "../../validation/regexValidation";

const goaloptions = [
  { value: "default", label: "Default" },
  { value: "cost_per_lead", label: "Cost Per Lead" },
  { value: "cost_per_sale", label: "Cost Per Sale" },
  { value: "value_over_spend", label: "Value/spend" }
];
class CampaignModal extends React.Component {
  state = {
    maxBudget: "",
    campaign: [],
    unassigned: true,
    active: true,
    search: "",
    selectedCampaign: [],
    filterCampaign: [],
    removeCampaign: [],
    name: "",
    budget: 0,
    goalType: "",
    goal: 0,
    budgetToAllocate: 0,
    tab: "1"
  };
  componentDidMount = async () => {
    if (!this.props.plusmodal) return false;
    if (this.props.edit) {
      let campaignByID = await getCampaignById(this.props.campaignId);
      if (campaignByID) {
        let updatedCampaign = await this.getCampaignData(campaignByID.channel);
        this.setState({
          selectedCampaign: campaignByID.campaigns,
          removeCampaign: campaignByID.campaigns,
          name: campaignByID.name,
          budget: campaignByID.budget.budget,
          goalType: this.getGoalType(campaignByID.budget.goal_type),
          goal: campaignByID.budget.goal_value
        });
        if (updatedCampaign) {
          let campaign = updatedCampaign;
          campaign.push(...campaignByID.campaigns);
          this.setState({ campaign });
          this.filterCampaign();
        }
      }
      return false;
    }
    let maxBudget = await budgetMax(this.props.accountId);
    if (maxBudget) this.setState({ maxBudget });
    let campaign = await this.getCampaignData();
    await this.setState({ campaign });
    this.filterCampaign();
  };
  getCampaignData = async (channel = "") => {
    let params = {
      channel: channel ? channel : this.props.channel,
      accountId: this.props.accountId,
      active: true,
      unassigned: true,
      q: ""
    };

    let campaign = await getCampaign(params);
    if (campaign) return campaign;
  };
  getGoalType = val => {
    let selectedVal = goaloptions.filter(i => i.value === val);
    return selectedVal;
  };
  campaignFilter = async (btnType = "") => {
    if (btnType === "active") {
      await this.setState({ active: !this.state.active });
    }
    if (btnType === "unassigned") {
      await this.setState({ unassigned: !this.state.unassigned });
    }
    if (btnType === "search") {
      await this.setState({ search: this.state.search });
    }
    let params = {
      channel: this.props.channel,
      accountId: this.props.accountId,
      active: this.state.active ? this.state.active : "",
      unassigned: this.state.unassigned ? this.state.unassigned : "",
      q: this.state.search
    };
    let campaign = await getCampaign(params);
    if (campaign) await this.setState({ campaign });
    this.filterCampaign();
  };

  filterCampaign = () => {
    let data = this.state.selectedCampaign.length
      ? this.state.campaign.filter(
          camp =>
            !this.state.selectedCampaign.some(
              selCamp => selCamp._id === camp._id
            )
        )
      : this.state.campaign;
    this.setState({ filterCampaign: data });
  };

  selectAll = async () => {
    if (this.state.campaign.length !== this.state.selectedCampaign.length) {
      let campaigns = this.state.campaign;
      for (let c = 0; c < campaigns.length; c++) {
        await this.checkBoxClicked(campaigns[c], "selectAll");
      }
    } else {
      let campaigns = this.state.campaign;
      for (let c = 0; c < campaigns.length; c++) {
        await this.checkBoxClicked(campaigns[c], "");
      }
    }
  };

  checkBoxClicked = async (item, selectDeselect = "") => {
    let {
      _id,
      name,
      group,
      adwords_channel_type,
      extensions,
      disabled_extensions,
      external_id,
      ad_problems,
      responsive_search_problems
    } = item;
    let selectedCampaign = {
      _id,
      name,
      group,
      adwords_channel_type,
      extensions,
      disabled_extensions,
      external_id,
      ad_problems,
      responsive_search_problems
    };

    //if _id already exist then remove item from selectedCampaign
    let index = this.state.selectedCampaign.findIndex(i => i._id === _id);
    if (index === -1) {
      await this.setState({
        selectedCampaign: [...this.state.selectedCampaign, selectedCampaign]
      });
      return true;
    }
    if (selectDeselect === "selectAll") {
      return false;
    }
    await this.setState({
      selectedCampaign: [
        ...this.state.selectedCampaign.slice(0, index),
        ...this.state.selectedCampaign.slice(index + 1)
      ]
    });
  };

  campClicked = type => {
    this.setState({ removeCampaign: this.state.selectedCampaign });
    this.filterCampaign();
  };
  createCamp = async () => {
    if (!this.state.name) {
      toastr.error("Group name is required");
      return false;
    }
    let params = await this.getParams();
    let create = await createCampaign(params);
    if (create) {
      this.props.plustoggle();
      this.props.campaignSaved("Success");
      toastr.success("Campaign Created Successfully");
    }
  };

  updateCamp = async () => {
    if (!this.state.name) {
      toastr.error("Group name is required");
      return false;
    }
    let params = await this.getParams();
    let update = await updateCampaign(this.props.campaignId, params);
    if (update) {
      this.props.plustoggle();
      this.props.campaignSaved("Success");
      toastr.success("Campaign Updated Successfully");
    }
  };

  getParams = () => {
    let params = {
      name: this.state.name,
      channel: this.props.channel,
      budget: {
        budget: this.state.budget,
        goal_type: this.state.goalType ? this.state.goalType.value : "default",
        is_monthly: true
      },
      waiting_for_client: false,
      campaigns: this.state.removeCampaign
    };
    if (this.state.goalType && this.state.goalType.value !== "default") {
      params.budget.goal_value = this.state.goal;
    }
    if (this.props.edit) {
      params.change_account_budget = true;
    } else {
      params.account_id = this.props.accountId;
    }
    return params;
  };

  syncCalled = async () => {
    let reqData = {
      accountId: this.props.accountId,
      type: "campaigns"
    };
    let sync = await syncApi(reqData);
    if (sync) {
      this.campaignFilter();
    }
  };

  deleteCamp = async () => {
    let deleteCamp = await deleteCampaign(this.props.campaignId);
    if (deleteCamp) {
      this.props.plustoggle();
      this.props.campaignSaved("Success");
      toastr.success("Campaign Deleted Successfully");
    }
  };
  toggleTab = activeTab => {
    if (this.state.tab !== activeTab) {
      this.setState({ tab: activeTab });
    }
  };
  getSocialIcon = channel => {
    if (channel === 11) {
      return bingAds;
    }
    if (channel === 2) {
      return googleAds;
    }
    if (channel === 24) {
      return facebookAds;
    } else {
      return googleAds;
    }
  };

  render() {
    const { plustoggle, plusmodal, accountId } = this.props;
    const {
      campaign,
      selectedCampaign,
      filterCampaign,
      removeCampaign,
      name,
      budget
    } = this.state;
    return (
      <Modal
        isOpen={plusmodal}
        toggle={plustoggle}
        size="lg"
        className="campeign-group-popup"
        centered
      >
        <ModalBody>
          <div className="main-title">
            <div className="google-ads">
              <img
                src={this.getSocialIcon(this.props.channel)}
                alt=""
                className="img-fluid"
                style={{ height: "80px", width: "120px" }}
              />
            </div>
            <h3 className="ib-tx-fifth f-bold text-center mb-0">
              {" "}
              {`${this.props.edit ? "Edit" : "Create"}`} Campaign Group{" "}
            </h3>
            {this.props.edit ? (
              <div className="cls-btn" onClick={plustoggle}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.40031 6.9999L14.0001 12.5997L19.6001 6.99977C19.9864 6.61346 20.6137 6.61346 21.0001 6.9999C21.3864 7.38621 21.3864 8.01348 21.0001 8.39979L15.4002 13.9998L21.0001 19.5997C21.3864 19.986 21.3865 20.6133 21.0001 20.9996C20.6137 21.3861 19.9864 21.3861 19.6001 20.9997L14.0001 15.3998L8.40031 20.9996C8.01387 21.3861 7.3866 21.3861 7.00029 20.9997C6.61385 20.6133 6.61385 19.986 7.00029 19.5996L12.6001 13.9998L7.00029 8.39992C6.61385 8.01348 6.61385 7.38621 7.00029 6.99977C7.3866 6.61346 8.01387 6.61346 8.40031 6.9999Z"
                    fill="#000000"
                  />
                </svg>
              </div>
            ) : null}
          </div>
          {/* first form start  */}
          <TabContent className="py-50" activeTab={this.state.tab}>
            <TabPane tabId="1">
              <div className="main-body pb-0">
                <div className="first-block slice-padding">
                  <div>
                    <div className="cls-main-wrapper">
                      <FormGroup className=" cls-wrap group-name-block ">
                        <Label
                          className="group-name-label cls-inputlabel"
                          for="website"
                        >
                          Group Name*
                        </Label>
                        <div className="cls-input-blk">
                          <Input
                            type="text"
                            name="website"
                            id="website"
                            placeholder="Enter Group Name"
                            max={10}
                            value={name}
                            className="gropname-input"
                            onChange={e =>
                              this.setState({ name: e.target.value })
                            }
                          />
                          <span style={{ color: "red" }}></span>
                        </div>
                      </FormGroup>
                    </div>
                    <div className="cls-main-wrapper">
                      <FormGroup className="cls-wrap budg-input-block ">
                        <Label
                          className="budg-label cls-inputlabel"
                          for="budget"
                        >
                          Budget*
                        </Label>
                        <div className="cls-input-blk doller">
                          <Input
                            type="text"
                            name="budget"
                            id="budget"
                            className="budg-input "
                            placeholder="0"
                            value={budget}
                            onChange={e => {
                              let val = e.target.value;
                              if (validateNum(val)) {
                                this.setState({ budget: val });
                              }
                            }}
                          />
                          <span style={{ color: "red" }}></span>
                        </div>
                      </FormGroup>
                    </div>
                    <div>
                      {/* < type="radio" id="Weekly" name="Repeat" label="Weekly" className="custom-own-radio" />  */}
                      <FormGroup check inline className="pb-1">
                        <Label
                          check
                          className="d-flex align-items-center ct-label-wrapper"
                        >
                          <CustomInput
                            type="radio"
                            name="basicRadio"
                            className="custom-own-radio"
                          />
                          Assign this Budget from Current Budget
                        </Label>
                      </FormGroup>
                    </div>
                    <div>
                      <FormGroup check inline className="">
                        <Label
                          check
                          className="d-flex align-items-center ct-label-wrapper"
                        >
                          <CustomInput
                            type="radio"
                            name="basicRadio"
                            className="custom-own-radio"
                            defaultChecked
                          />{" "}
                          Increase Total Budget with this budget
                        </Label>
                      </FormGroup>
                    </div>
                  </div>
                </div>
                <div className="second-block slice-padding pb-0">
                  <div className="main-g-wrap">
                    <div className="main-block gt-main">
                      <FormGroup className="gt-wrap">
                        <Label for="website" className="gt-label">
                          Goal Type
                        </Label>
                        <div className="gt-select">
                          <div className="custom-arrow-hide manager-select">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              name="color"
                              value={this.state.goalType}
                              onChange={e => this.setState({ goalType: e })}
                              options={goaloptions}
                              isClearable={false}
                              placeholder="Select Goal Type"
                            />
                          </div>
                          <span style={{ color: "red" }}></span>
                        </div>
                      </FormGroup>
                    </div>
                    <div className="g-blk">
                      {this.state.goalType &&
                      this.state.goalType.value !== "default" ? (
                        <FormGroup className="g-block-wrap">
                          <Label className="g-label" for="budget">
                            Goal
                          </Label>
                          <div className="g-input doller">
                            <Input
                              type="text"
                              name="budget"
                              id="budget"
                              placeholder="0"
                              value={this.state.goal}
                              onChange={e => {
                                let val = e.target.value;
                                if (validateNum(val)) {
                                  this.setState({ goal: val });
                                }
                              }}
                            />
                            <span style={{ color: "red" }}></span>
                          </div>
                        </FormGroup>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </TabPane>
            <TabPane tabId="2">
              <div className="main-body second-form pb-0">
                <div className="first-block slice-padding pb-0">
                  <Row>
                    <Col sm="12">
                      <div className="d-inline-flex search-table-data">
                        <FormGroup className="mb-0">
                          <Input
                            type="text"
                            name="name"
                            id="campaign"
                            placeholder="Type Campaign name here"
                            onChange={e =>
                              this.setState({ search: e.target.value })
                            }
                            value={this.state.search}
                            onKeyDown={e => {
                              if (e.key === "Enter") {
                                this.campaignFilter("search");
                              }
                            }}
                          ></Input>
                          <div
                            className="search-icon"
                            onClick={() => this.campaignFilter("search")}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M5.12841 0C2.30068 0 0 2.37073 0 5.28455C0 8.19853 2.30068 10.5691 5.12841 10.5691C7.9563 10.5691 10.2568 8.19853 10.2568 5.28455C10.2568 2.37073 7.9563 0 5.12841 0ZM5.12841 9.59351C2.82268 9.59351 0.946785 7.6605 0.946785 5.28457C0.946785 2.90864 2.82268 0.975609 5.12841 0.975609C7.43415 0.975609 9.31004 2.90862 9.31004 5.28455C9.31004 7.66048 7.43415 9.59351 5.12841 9.59351Z"
                                fill="#9D9D9D"
                              />
                              <path
                                d="M11.5066 11.1672L8.79247 8.37047C8.60753 8.1799 8.30802 8.1799 8.12308 8.37047C7.93814 8.56087 7.93814 8.86983 8.12308 9.06023L10.8372 11.857C10.9297 11.9523 11.0507 11.9999 11.1719 11.9999C11.2929 11.9999 11.4141 11.9523 11.5066 11.857C11.6915 11.6666 11.6915 11.3576 11.5066 11.1672Z"
                                fill="#9D9D9D"
                              />
                            </svg>
                          </div>
                        </FormGroup>
                      </div>
                    </Col>
                    <Col sm="12">
                      <ButtonGroup className="ct-metnor">
                        <Button
                          color="transparent"
                          className="refresh-btn nrm-btn"
                          onClick={() => this.syncCalled()}
                        >
                          <svg
                            width="16"
                            height="17"
                            viewBox="0 0 16 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.3324 0C13.0122 0 12.7527 0.259527 12.7527 0.579681V2.6972C9.76835 -0.192106 5.00683 -0.115006 2.11753 2.86933C0.755871 4.27579 -0.00375615 6.15775 1.39668e-05 8.11536C1.39668e-05 8.43552 0.259541 8.69504 0.579695 8.69504C0.899849 8.69504 1.15934 8.43552 1.15934 8.11536C1.16005 4.5938 4.01539 1.73955 7.53698 1.74027C9.32548 1.7406 11.0316 2.49208 12.2392 3.81132L9.67124 4.66747C9.36712 4.76865 9.20256 5.0972 9.30374 5.40132C9.40492 5.70544 9.73347 5.87 10.0376 5.76882L13.5156 4.60949C13.753 4.53042 13.9129 4.30788 13.9121 4.05766V0.579647C13.9121 0.259527 13.6526 0 13.3324 0Z"
                              fill="#888888"
                            />
                            <path
                              d="M14.4916 7.53564C14.1715 7.53564 13.912 7.79517 13.912 8.11533C13.9112 11.6369 11.0559 14.4911 7.53431 14.4904C5.74582 14.4901 4.03972 13.7386 2.83213 12.4194L5.40005 11.5632C5.70418 11.462 5.86874 11.1335 5.76756 10.8294C5.66637 10.5252 5.33783 10.3607 5.03371 10.4619L1.55569 11.6212C1.31827 11.7003 1.1584 11.9228 1.15918 12.173V15.651C1.15918 15.9712 1.41871 16.2307 1.73886 16.2307C2.05902 16.2307 2.31854 15.9712 2.31854 15.651V13.5335C5.30291 16.4228 10.0645 16.3457 12.9537 13.3614C14.3154 11.9549 15.075 10.0729 15.0713 8.11533C15.0713 7.79517 14.8118 7.53564 14.4916 7.53564Z"
                              fill="#888888"
                            />
                          </svg>
                        </Button>
                        <Button
                          color="transparent"
                          className="inactive-too nrm-btn"
                          onClick={() => this.campaignFilter("active")}
                        >
                          <span className="blk-1">
                            {this.state.active ? (
                              <svg
                                width="18"
                                height="15"
                                viewBox="0 0 18 15"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M9.13477 4.74866L6.64797 7.23546L6.63612 7.1052C6.63612 5.79863 7.69794 4.73682 9.0045 4.73682L9.13477 4.74866Z"
                                  fill="#888888"
                                />
                                <path
                                  d="M9.00346 3.15796C6.82455 3.15796 5.05615 4.92637 5.05615 7.10528C5.05615 7.61448 5.15877 8.1 5.3364 8.54603L3.02723 10.8552C1.83515 9.86048 0.895683 8.57367 0.315431 7.10528C1.68513 3.63956 5.05219 1.18433 9.00343 1.18433C10.1087 1.18433 11.1665 1.38168 12.1494 1.73694L10.4442 3.43821C9.99818 3.26454 9.51267 3.15796 9.00346 3.15796Z"
                                  fill="#888888"
                                />
                                <path
                                  d="M16.8981 1.00656L15.0981 2.80653L14.7389 3.16575C16.0415 4.18415 17.0717 5.53809 17.6875 7.10514C16.3217 10.5709 12.9507 13.0261 9.00343 13.0261C7.77975 13.0261 6.61136 12.7893 5.54163 12.359L5.2061 12.6945L2.90481 14.9997L1.89825 13.9971L15.8915 0L16.8981 1.00656ZM12.5323 5.36834L11.3126 6.58806C11.3481 6.7578 11.3718 6.92751 11.3718 7.10514C11.3718 8.41171 10.31 9.47352 9.00343 9.47352C8.8258 9.47352 8.65605 9.44984 8.49026 9.41431L7.27055 10.634C7.79555 10.8946 8.37973 11.0525 9.00343 11.0525C11.1823 11.0525 12.9507 9.28405 12.9507 7.10514C12.9507 6.48148 12.7928 5.89727 12.5323 5.36834Z"
                                  fill="#888888"
                                />
                              </svg>
                            ) : (
                              <svg
                                width="21"
                                height="13"
                                viewBox="0 0 21 13"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M0.214491 5.98462C0.39679 5.74021 4.74035 0 10.2879 0C15.8354 0 20.1791 5.74021 20.3612 5.98439C20.5339 6.21626 20.5339 6.53076 20.3612 6.76263C20.1791 7.00705 15.8354 12.7473 10.2879 12.7473C4.74035 12.7473 0.39679 7.00701 0.214491 6.76283C0.0415974 6.53099 0.0415974 6.21626 0.214491 5.98462ZM10.2879 11.4286C14.3742 11.4286 17.9134 7.61869 18.9611 6.37318C17.9147 5.12657 14.383 1.31867 10.2879 1.31867C6.20173 1.31867 2.66277 5.1279 1.61465 6.37407C2.66097 7.62064 6.19276 11.4286 10.2879 11.4286Z"
                                  fill="#888888"
                                />
                                <path
                                  d="M10.2884 2.41748C12.514 2.41748 14.3247 4.19221 14.3247 6.37354C14.3247 8.55488 12.514 10.3296 10.2884 10.3296C8.06275 10.3296 6.252 8.55488 6.252 6.37354C6.252 4.19221 8.06275 2.41748 10.2884 2.41748ZM10.2884 9.01089C11.7722 9.01089 12.9792 7.8278 12.9792 6.37354C12.9792 4.91928 11.7721 3.73619 10.2884 3.73619C8.80457 3.73619 7.59747 4.91928 7.59747 6.37354C7.59747 7.8278 8.80454 9.01089 10.2884 9.01089Z"
                                  fill="#888888"
                                />
                              </svg>
                            )}
                          </span>
                          <span className="blk-2">Show Inactive Too</span>
                        </Button>
                        <Button
                          color="transparent"
                          className="assign-too nrm-btn"
                          onClick={() => this.campaignFilter("unassigned")}
                        >
                          <span className="blk-1">{ComonIcons.dots}</span>
                          <span className="blk-2">Show Assigned Too</span>
                        </Button>
                      </ButtonGroup>
                    </Col>
                    <Col sm="12">
                      <Label className="cp-title">Campaign</Label>
                    </Col>
                    <Col sm="12">
                      <div className="">
                        <div className="camp-box">
                          <div className="campaign-check-box-head">
                            <div className="d-flex align-items-center">
                              <div className="d-inline-flex span-1">
                                <Checkbox
                                  color="primary"
                                  // icon={<Check className="vx-icon" size={16} />}
                                  icon={
                                    <Square className="vx-icon" size={13} />
                                  }
                                  checked={
                                    selectedCampaign.length ? true : false
                                  }
                                  onChange={() => this.selectAll()}
                                />
                              </div>
                              <div className="d-inline-flex span-2">
                                {selectedCampaign.length &&
                                filterCampaign.length
                                  ? `${
                                      filterCampaign.filter(i =>
                                        selectedCampaign.some(
                                          s => s._id === i._id
                                        )
                                      ).length
                                    }/${filterCampaign.length} Items`
                                  : `${filterCampaign.length} Items`}
                              </div>
                            </div>
                          </div>
                          <div className="campaign-check-box-list">
                            <ul className="chk-wrapper">
                              {filterCampaign.length
                                ? filterCampaign.map((itm, idx) => {
                                    return (
                                      <li className="chk-element">
                                        <Checkbox
                                          color="primary"
                                          onChange={e =>
                                            this.checkBoxClicked(itm)
                                          }
                                          icon={
                                            <Check
                                              className="vx-icon"
                                              size={13}
                                            />
                                          }
                                          checked={
                                            selectedCampaign.findIndex(
                                              i => i._id === itm._id
                                            ) === -1
                                              ? false
                                              : true
                                          }
                                          label={itm.name}
                                        />
                                      </li>
                                    );
                                  })
                                : null}
                            </ul>
                          </div>
                        </div>
                        <div className="my-1 btns-campeign">
                          <Button
                            color="transparent"
                            className="nrm-btn mr-2"
                            onClick={() => this.campClicked()}
                          >
                            <span className="blk-1">
                              <svg
                                width="6"
                                height="11"
                                viewBox="0 0 6 11"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M0.135641 0.134853C0.0926486 0.177394 0.0585403 0.227959 0.0352618 0.283645C0.0119833 0.339331 1.26415e-07 0.399039 1.25696e-07 0.459343C1.24977e-07 0.519646 0.0119833 0.579355 0.0352618 0.635041C0.0585403 0.690727 0.0926486 0.741292 0.135641 0.783833L4.88327 5.50368L0.135641 10.2235C0.0521475 10.3102 0.00612694 10.426 0.00743448 10.546C0.00874202 10.666 0.0572783 10.7807 0.14264 10.8656C0.228003 10.9504 0.343402 10.9987 0.464116 11C0.584829 11.0013 0.701252 10.9555 0.788443 10.8725L5.86485 5.82581C5.95139 5.73974 6 5.62302 6 5.50132C6 5.37963 5.95139 5.26291 5.86485 5.17683L0.788444 0.134853C0.745653 0.0921126 0.69479 0.058197 0.638776 0.0350552C0.582763 0.0119124 0.5227 -9.47441e-07 0.462042 -9.48165e-07C0.401384 -9.48888e-07 0.341322 0.0119123 0.285308 0.0350552C0.229295 0.058197 0.178432 0.0921125 0.135641 0.134853Z"
                                  fill="#9D9D9D"
                                />
                              </svg>
                            </span>
                            <span className="blk-2">Select Campaigns</span>
                          </Button>
                          <Button
                            color="transparent"
                            className="nrm-btn mr-2 remove-btn"
                            onClick={() => this.campClicked()}
                          >
                            <span className="blk-1">
                              <svg
                                width="6"
                                height="11"
                                viewBox="0 0 6 11"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5.86436 10.8651C5.90735 10.8226 5.94146 10.772 5.96474 10.7164C5.98802 10.6607 6 10.601 6 10.5407C6 10.4804 5.98802 10.4206 5.96474 10.365C5.94146 10.3093 5.90735 10.2587 5.86436 10.2162L1.11673 5.49632L5.86436 0.776465C5.94785 0.689784 5.99387 0.574041 5.99257 0.454034C5.99126 0.334027 5.94272 0.219302 5.85736 0.13444C5.772 0.0495769 5.6566 0.00132683 5.53588 2.69384e-05C5.41517 -0.00127296 5.29875 0.0444808 5.21156 0.127485L0.135152 5.17419C0.0486119 5.26026 2.41802e-07 5.37698 2.36482e-07 5.49868C2.31163e-07 5.62037 0.0486119 5.73709 0.135152 5.82317L5.21156 10.8651C5.25435 10.9079 5.30521 10.9418 5.36122 10.9649C5.41724 10.9881 5.4773 11 5.53796 11C5.59862 11 5.65868 10.9881 5.71469 10.9649C5.7707 10.9418 5.82157 10.9079 5.86436 10.8651Z"
                                  fill="#9D9D9D"
                                />
                              </svg>
                            </span>
                            <span className="blk-2">Remove Campaigns</span>
                          </Button>
                        </div>
                        <div className="camp-box">
                          <div className="campaign-check-box-head">
                            <div className="d-flex align-items-center">
                              <div className="d-inline-flex span-1">
                                <Checkbox
                                  color="primary"
                                  // icon={<Check className="vx-icon" size={16} />}
                                  icon={
                                    <Square className="vx-icon" size={13} />
                                  }
                                />
                              </div>
                              <div className="d-inline-flex span-2">
                                {removeCampaign.filter(
                                  i =>
                                    !selectedCampaign.some(s => s._id === i._id)
                                ).length !== 0
                                  ? `${
                                      removeCampaign.filter(
                                        i =>
                                          !selectedCampaign.some(
                                            s => s._id === i._id
                                          )
                                      ).length
                                    }/${removeCampaign.length} Items`
                                  : `${removeCampaign.length} Items`}
                              </div>
                            </div>
                          </div>
                          <div className="campaign-check-box-list">
                            <ul className="chk-wrapper">
                              {removeCampaign.length
                                ? removeCampaign.map((itm, idx) => {
                                    return (
                                      <li className="chk-element">
                                        <Checkbox
                                          color="primary"
                                          icon={
                                            <Check
                                              className="vx-icon"
                                              size={13}
                                            />
                                          }
                                          label={itm.name}
                                          checked={
                                            selectedCampaign.findIndex(
                                              i => i._id === itm._id
                                            ) === -1
                                              ? true
                                              : false
                                          }
                                          onChange={() => {
                                            this.checkBoxClicked(itm);
                                          }}
                                        />
                                      </li>
                                    );
                                  })
                                : null}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  <Row className="no-gutters">
                    <Col sm="6">
                      <div className="cts-input-blk budget-locate  ">
                        <Label for="website" className="ctm-blk-label">
                          Budget to allocate*
                        </Label>
                        <FormGroup className="with-function-arrow mb-0 doller ">
                          <Input
                            type="text"
                            name="name"
                            id="website"
                            placeholder="value"
                            value={budget}
                            onChange={e => {
                              let val = e.target.value;
                              if (validateNum(val)) {
                                this.setState({ budget: val });
                              }
                            }}
                          />
                          <div className="functionality-block">
                            <div className="increase link ">
                              {ComonIcons.Table_clm_increase}
                            </div>
                            <div className="decrease link">
                              {ComonIcons.Table_clm_decrease}
                            </div>
                          </div>
                        </FormGroup>
                      </div>
                    </Col>
                    <Col sm="6">
                      <div className="cts-input-blk remain-locate ">
                        <Label for="website" className="ctm-blk-label">
                          Remaining budget to allocate
                        </Label>
                        <FormGroup className="with-function-arrow mb-0">
                          <Input
                            type="text"
                            name="name"
                            id="website"
                            placeholder=" "
                            disabled
                          />
                          {/* <div className="functionality-block">
                            <div className="increase link ">
                              {ComonIcons.Table_clm_increase}
                            </div>
                            <div className="decrease link">
                              {ComonIcons.Table_clm_decrease}
                            </div>
                          </div> */}
                        </FormGroup>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </TabPane>
          </TabContent>

          {/* </ModalBody>
                          <ModalFooter className="border-0">
                                <Button color="transparent" className="btn-custom-grey" onClick={this.plustoggle}> Cancel </Button>
                                  <Button color="primary" onClick={this.plustoggle}>Select Campaigns</Button>{' '}
                                </ModalFooter> */}
          {/* first form end  */}
          {/* second form start  */}
        </ModalBody>
        <ModalFooter className="border-0">
          {this.state.tab === "2" ? (
            <Button
              color="transparent"
              className="btn-custom-grey"
              onClick={() => this.toggleTab("1")}
            >
              Back
            </Button>
          ) : null}
          {!this.props.edit && this.state.tab === "1" ? (
            <Button
              color="transparent"
              className="btn-custom-grey"
              onClick={plustoggle}
            >
              Cancel
            </Button>
          ) : null}
          {this.props.edit ? (
            <Button
              color="transparent"
              className="btn btn-custom-danger"
              onClick={() => {
                this.deleteCamp();
              }}
            >
              {" "}
              Delete{" "}
            </Button>
          ) : null}

          {this.state.tab === "1" ? (
            <Button
              color={this.props.edit ? "transparent" : "primary"}
              className={this.props.edit ? "btn-custom-grey" : ""}
              onClick={() => this.toggleTab("2")}
            >
              Select Campaigns
            </Button>
          ) : null}

          {!this.props.edit && this.state.tab === "2" ? (
            <Button color="primary" onClick={() => this.createCamp()}>
              Create
            </Button>
          ) : null}

          {this.props.edit ? (
            <Button color="primary" onClick={() => this.updateCamp()}>
              Save
            </Button>
          ) : null}
        </ModalFooter>
        {/* second form end */}
      </Modal>
    );
  }
}
const mapStateToProps = state => {
  return {};
};
export default connect(mapStateToProps, { createCampaign })(CampaignModal);
