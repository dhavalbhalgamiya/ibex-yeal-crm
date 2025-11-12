import React from "react";
import {
  Table,
  FormGroup,
  Input,
  Modal,
  ModalBody,
  ModalFooter,
  Button
} from "reactstrap";
import Select , { components} from "react-select";
import { Check, AlertTriangle } from "react-feather";
import Checkbox from "../@vuexy/checkbox/CheckboxesVuexy";
import { ComonIcons } from "../../contents/commonIcons";
import Plus_drp from "../../views/business/dashbord_components/plus_drp";
import CalendarModal from "./CalendarModal";
import {
  getBudget,
  setBudget
} from "../../redux/actions/apiAction/dashBoardApi";
import { setTableLoader } from "../../redux/actions/loader/loaderAction";
import { connect } from "react-redux";
import Loader from "../@vuexy/spinner/Loading-spinner";
import userImg from "../../assets/img/portrait/small/avatar-s-1.jpg";
import { API_ROOT_IP } from "../../constant/config";
import { validateDigit, validateNum } from "../../validation/regexValidation";
import { signPrice } from "../../validation/numberValidation";
import facebookadsIco from "../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../assets/img/svg/bing.svg";
import adwordsIco from "../../assets/img/logo/grid-logo/adwords.png";
import { toastr } from "react-redux-toastr";
const goaloptions = [
  { value: "default", label: "Default" },
  { value: "cost_per_lead", label: "Cost Per Lead" },
  { value: "cost_per_sale", label: "Cost Per Sale" },
  { value: "value_over_spend", label: "Value/spend" }
];
const goalsOp = [
  { value: "cost_per_lead", label: "Cost Per Lead" },
  { value: "cost_per_sale", label: "Cost Per Sale" },
  { value: "value_over_spend", label: "Value/spend" }
];

const DropdownIndicator = props => {
  return (
    <components.DropdownIndicator {...props}>
        <svg width="13" height="7" viewBox="0 0 13 7" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.8406 0.158247C12.7904 0.10809 12.7306 0.0682969 12.6648 0.0411386C12.599 0.0139803 12.5284 0 12.4571 0C12.3859 0 12.3153 0.0139803 12.2495 0.0411386C12.1837 0.0682969 12.1239 0.10809 12.0737 0.158247L6.49565 5.69715L0.91764 0.158247C0.815199 0.0608388 0.678412 0.00714809 0.536586 0.00867355C0.394759 0.010199 0.259175 0.0668247 0.158883 0.166414C0.0585909 0.266003 0.00156809 0.400636 3.18603e-05 0.541468C-0.00150437 0.682301 0.0525682 0.818128 0.150664 0.919851L6.11495 6.84232C6.21667 6.94329 6.35461 7 6.49843 7C6.64226 7 6.7802 6.94329 6.88192 6.84232L12.8406 0.919851C12.8911 0.869928 12.9312 0.810588 12.9586 0.745239C12.9859 0.67989 13 0.609817 13 0.539049C13 0.468281 12.9859 0.398209 12.9586 0.332859C12.9312 0.26751 12.8911 0.20817 12.8406 0.158247Z" fill="#BBBBBB"/>
</svg>

    </components.DropdownIndicator>
  );
};
let customCamp = {
  budget: 0,
  daily_factors: {},
  goal_type: "default",
  goal_value: 0,
  is_monthly: true,
  model: { name: "Custom Group", waiting_for_client: false },
  since: new Date().toISOString(),
  until: null,
  weekday_factors: null
};
const monthsWords = [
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
class ChannelBudget extends React.Component {
  state = {
    clmodal: false,
    budget: {},
    monthYear: "",
    loader: false,
    amount: 0,
    dailyFactor: {},
    dailyFactorType: "",
    parentIndex: "",
    childIndex: "",
    dashDate: "",
    selectedChildIdx: [],
    selectedParentIdx: ""
  };

  componentDidMount = async () => {
    this.setState({ loader: true });
    let month = this.props.selectedDate.split("-")[1];
    let year = this.props.selectedDate.split("-")[0];
    let monthYear = `${monthsWords[month - 1]} ${year}`;
    this.setState({ monthYear });
    let prepend = ("0" + month).slice(-2);
    let date = `${prepend}-${year}`;
    let businessId = this.props.businessId;
    this.setState({ dashDate: date });
    let budget = await getBudget(date, businessId);
    this.setState({ budget });
    this.setState({ loader: false });
  };
  componentWillUnmount = () => {
    this.setState({ budget: {} });
  };
  cltoggle = e => {
    this.setState({ clmodal: !this.state.clmodal });
  };
  arrowBlock = (value, parentIdx = "", type = "") => {
    return (
      <div className="functionality-block">
        <div
          className="increase link "
          onClick={() => this.increaseValue(value, parentIdx, type)}
        >
          {ComonIcons.Table_clm_increase}
        </div>
        <div
          className="decrease link"
          onClick={() => this.decreaseValue(value, parentIdx, type)}
        >
          {ComonIcons.Table_clm_decrease}
        </div>
      </div>
    );
  };

  getGoalValue = value => {
    let goalValue = goalsOp.filter(i => i.value === value);
    return goalValue;
  };
  goalOpchange = selected => {
    let value = selected.value;
    let budget = { ...this.state.budget };
    budget.goal_type = value;
    this.setState({ budget });
  };

  increaseValue = (val, parentIdx = "", type = "") => {
    let value = parseInt(val);
    if (type === "account") {
      this.accountBudget(val, parentIdx);
    }
    this.valueChange(value + 1);
  };

  decreaseValue = (val, parentIdx = "", type = "") => {
    let value = parseInt(val);
    if (value === 0) {
      return false;
    }
    if (type === "account") {
      this.accountBudget(val, parentIdx);
    }
    this.valueChange(value - 1);
  };
  valueChange = val => {
    let isNum = validateNum(val);
    if (!isNum) {
      return false;
    }
    let budget = { ...this.state.budget };
    budget.goal_value = val;
    this.setState({ budget });
  };

  weekDay = factors => {
    if (!factors.length) {
      let budget = { ...this.state.budget };
      budget.weekday_factors = [100, 100, 100, 100, 100, 100, 100];
      this.setState({ budget });
    }
    if (factors.length) {
      let budget = { ...this.state.budget };
      budget.weekday_factors = [];
      this.setState({ budget });
    }
  };
  changeWeekValue = (val, index) => {
    let isDigit = validateDigit(val);
    if (!isDigit) {
      return false;
    }
    let value = parseFloat(val);
    let budget = { ...this.state.budget };
    budget.weekday_factors[index] = value;
    this.setState({ budget });
  };

  changeDailyFactor = val => {
    let budget = { ...this.state.budget };
    if (this.state.dailyFactorType === "account") {
      let parentIdx = this.state.parentIndex;
      let accounts = budget.accounts.map((itm, idx) => {
        if (idx === parentIdx) {
          return {
            ...itm,
            daily_factors: val
          };
        }
        return itm;
      });
      budget.accounts = accounts;
      this.setState({ budget, dailyFactorType: "", parentIndex: "" });
      return true;
    }
    if (this.state.dailyFactorType === "camp") {
      let parentIdx = this.state.parentIndex;
      let childIdx = this.state.childIndex;
      let accounts = budget.accounts.map((itm, idx) => {
        if (idx === parentIdx) {
          return {
            ...itm,
            campaign_groups: [
              ...itm.campaign_groups.map((item, indx) => {
                if (indx === childIdx) {
                  return {
                    ...item,
                    daily_factors: val
                  };
                }
                return item;
              })
            ]
          };
        }
        return itm;
      });
      budget.accounts = accounts;
      this.setState({
        budget,
        dailyFactorType: "",
        parentIndex: "",
        childIdx: ""
      });
      return true;
    }
    budget.daily_factors = val;
    this.setState({ budget });
  };
  accountChecked = (parentIdx, status) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          model: { ...itm.model, status: status }
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  accountBudget = (val, parentIdx) => {
    if (!validateNum(val)) {
      return false;
    }
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          budget: val
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  getGoalValueAcc = value => {
    let goalValue = goalsOp.filter(i => i.value === value);
    return goalValue;
  };
  goalOpchangeAcc = (selected, parentIdx) => {
    let value = selected.value;
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          goal_type: value
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };
  accountGoalChange = (val, parentIdx) => {
    let isNum = validateNum(val);
    if (!isNum) {
      return false;
    }
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          goal_value: val
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };
  weekDayAcc = (factors, parentIdx) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          weekday_factors: factors.length
            ? []
            : [100, 100, 100, 100, 100, 100, 100]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  changeWeekValueAcc = (val, indx, parentIdx) => {
    let isDigit = validateDigit(val);
    if (!isDigit) {
      return false;
    }
    let value = parseFloat(val);
    let budget = { ...this.state.budget };
    let weekday_factors = budget.accounts[parentIdx].weekday_factors;
    weekday_factors[indx] = value;
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          weekday_factors: weekday_factors
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  clientWaitClicked = (waiting_for_client, parentIdx, childIdx) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  model: {
                    ...item.model,
                    waiting_for_client: !waiting_for_client
                  }
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  accountBudgetCamp = (val, parentIdx, childIdx) => {
    if (!validateNum(val)) {
      return false;
    }
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  budget: val
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  goalOpchangeCamp = (val, parentIdx, childIdx) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  goal_type: val
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  campGoalChange = (val, parentIdx, childIdx) => {
    let isNum = validateNum(val);
    if (!isNum) {
      return false;
    }
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  goal_value: val
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  weekDayCamp = (factors, parentIdx, childIdx) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  weekday_factors: factors.length
                    ? []
                    : [100, 100, 100, 100, 100, 100, 100]
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };

  changeWeekValueCamp = (val, indx, parentIdx, childIdx) => {
    let isDigit = validateDigit(val);
    if (!isDigit) {
      return false;
    }
    let value = parseFloat(val);
    let budget = { ...this.state.budget };
    let weekday_factors =
      budget.accounts[parentIdx].campaign_groups[childIdx].weekday_factors;
    weekday_factors[indx] = value;
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  weekday_factors: weekday_factors
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };
  deleteCampaign = (parentIdx, childIdx) => {
    let budget = { ...this.state.budget };

    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.slice(0, childIdx),
            ...itm.campaign_groups.slice(childIdx + 1)
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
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

  createCustomCamp = parentIdx => {
    let budget = { ...this.state.budget };
    let campaign_groups = budget.accounts[parentIdx].campaign_groups;
    campaign_groups.push(customCamp);
    let selectedChildIdx = campaign_groups.reduce((r, n, i) => {
      !n.hasOwnProperty("_id") && r.push(i);
      return r;
    }, []);

    this.setState({ selectedChildIdx });
    this.setState({ selectedParentIdx: parentIdx });
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: campaign_groups
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    // console.log("budget", budget);
    this.setState({ budget });
  };
  campName = (val, parentIdx, childIdx) => {
    let budget = { ...this.state.budget };
    let accounts = budget.accounts.map((itm, idx) => {
      if (idx === parentIdx) {
        return {
          ...itm,
          campaign_groups: [
            ...itm.campaign_groups.map((item, indx) => {
              if (indx === childIdx) {
                return {
                  ...item,
                  model: {
                    ...item.model,
                    name: val
                  }
                };
              }
              return item;
            })
          ]
        };
      }
      return itm;
    });
    budget.accounts = accounts;
    this.setState({ budget });
  };
  saveClicked = async () => {
    let saveBudget = await setBudget(
      this.state.dashDate,
      this.props.businessId,
      this.state.budget
    );
    if (!saveBudget) {
      this.props.budgetSaved("failed");
      return false;
    }
    this.props.toggle();
    this.props.budgetSaved("Success");
    toastr.success("Channel Budget Saved Succesfully");
  };
  render() {
    const { isOpen, toggle } = this.props;
    const { budget } = this.state;
    return (
      <>
        <Modal
          isOpen={isOpen}
          toggle={toggle}
          size="lg"
          className="custom-popup dashboard-budget-modal"
          centered
        >
          {this.state.loader ? (
            <Loader />
          ) : (
            <>
              {Object.keys(this.state.budget).length ? (
                <>
                  <ModalBody>
                    <div className>
                      <h3 className="ib-tx-fifth f-bold">
                        {" "}
                        {this.state.monthYear}{" "}
                      </h3>
                    </div>
                    <div className="horizontal-responsive-table popup-table-block height-change">
                      <Table responsive className="edit-table">
                        <thead className="main-head">
                          <tr>
                            <th className="main-title"></th>
                            <th className="budget">Budget</th>
                            <th className="goal">Goal</th>
                            <th className="target">Target</th>
                            <th className="days-"></th>
                            <th className="days">Days Of Week</th>
                            <th className="days">Daily Factors</th>
                          </tr>
                          <tr className="vertical-middle">
                            <th className="main-title">
                              <div className={`d-flex align-items-center `}>
                                <div className={`user-image height-set `}>
                                  <img
                                    src={
                                      this.state.budget.model
                                        ? this.state.budget.model.image_small
                                          ? `${API_ROOT_IP}/media/${this.state.budget.model.image_small}`
                                          : userImg
                                        : userImg
                                    }
                                    alt="avatar"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="user-content">
                                  <h4
                                    className={`text-type mb-0 ib-tx-primary  `}
                                    style={{fontWeight:'600'}}
                                  >
                                    {" "}
                                    {this.state.budget.model
                                      ? this.state.budget.model.name
                                      : ""}
                                  </h4>
                                </div>
                              </div>
                            </th>
                            <th className="budget custom-counter">
                              <FormGroup className="with-function-arrow mb-0">
                                <Input
                                  type="text"
                                  name="name"
                                  id="website"
                                  placeholder="value"
                                  value={signPrice(budget.budget)}
                                  disabled
                                />
                                {/* {this.arrowBlock()} */}
                              </FormGroup>
                            </th>
                            <th className="goal-counter">
                              <Select
                                value={this.getGoalValue(budget.goal_type)}
                                onChange={e => this.goalOpchange(e)}
                                options={goalsOp}
                                className="custom-side-line-hide"
                                placeholder="value/spend"
                                components={{DropdownIndicator }}
                              />
                            </th>
                            <th className="target custom-counter">
                              <FormGroup className="with-function-arrow mb-0">
                                <Input
                                  type="text"
                                  name="name"
                                  id="website"
                                  placeholder="value"
                                  value={budget.goal_value}
                                  onChange={e =>
                                    this.valueChange(e.target.value)
                                  }
                                />
                                {this.arrowBlock(budget.goal_value)}
                              </FormGroup>
                            </th>
                            <th className="days-checked">
                              <div>
                                <Checkbox
                                  color="primary"
                                  icon={<Check className="vx-icon" size={16} />}
                                  //   defaultChecked={false}
                                  checked={budget.weekday_factors.length}
                                  onChange={() =>
                                    this.weekDay(budget.weekday_factors)
                                  }
                                />
                              </div>
                            </th>
                            <th className="days ">
                              {budget.weekday_factors.length ? (
                                <>
                                  <div className="title-block">
                                    <ul className="days-list">
                                      <li className="days-element">Su</li>
                                      <li className="days-element">Mo</li>
                                      <li className="days-element">Tu</li>
                                      <li className="days-element">We</li>
                                      <li className="days-element">Th</li>
                                      <li className="days-element">Fr</li>
                                      <li className="days-element">Sa</li>
                                    </ul>
                                  </div>
                                  <div>
                                    <ul className="days-list with-value disabled">
                                      {budget.weekday_factors.map(
                                        (itm, idx) => {
                                          return (
                                            <li className="days-element">
                                              <Input
                                                type="text"
                                                className="form-control"
                                                value={itm}
                                                onChange={e =>
                                                  this.changeWeekValue(
                                                    !e.target.value
                                                      ? 0
                                                      : e.target.value,
                                                    idx
                                                  )
                                                }
                                                maxLength={4}
                                              />
                                            </li>
                                          );
                                        }
                                      )}
                                    </ul>
                                  </div>
                                </>
                              ) : null}
                            </th>
                            <th
                              className="days c-pointer"
                              onClick={() => {
                                this.setState({
                                  amount: budget.budget,
                                  dailyFactor: budget.daily_factors
                                });
                                this.cltoggle();
                              }}
                            >
                              {Object.keys(budget.daily_factors).length
                                ? `${
                                    Object.keys(budget.daily_factors).length
                                  } daily factors`
                                : "None"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {budget.accounts.map((parent, parentIdx) => {
                            return (
                              <>
                                <tr className="vertical-middle">
                                  <td className="main-title">
                                    <div className="tbody-main-title">
                                      <div className="block-1">
                                        <Checkbox
                                          color="primary"
                                          icon={
                                            <Check
                                              className="vx-icon"
                                              size={16}
                                            />
                                          }
                                          checked={
                                            parent.model.status === "active"
                                              ? true
                                              : false
                                          }
                                          onChange={() =>
                                            this.accountChecked(
                                              parentIdx,
                                              parent.model.status === "active"
                                                ? "inactive"
                                                : "active"
                                            )
                                          }
                                        />
                                      </div>
                                      <div className="block-2">
                                        <div className={`user-image rounded-0`}>
                                          <span className={`social-icons`}>
                                            <img
                                              src={this.getSocialIcon(
                                                parent.model.type
                                              )}
                                              alt=""
                                              className="img-fluid"
                                            />
                                          </span>
                                        </div>
                                      </div>
                                      <div className="block-3">
                                        <Plus_drp
                                          disabled={
                                            parent.model.status === "active"
                                              ? false
                                              : true
                                          }
                                          customCamp={() =>
                                            this.createCustomCamp(parentIdx)
                                          }
                                        />
                                      </div>
                                    </div>
                                  </td>
                                  <td className="budget custom-counter">
                                    <FormGroup className="with-function-arrow mb-0">
                                      <Input
                                        type="text"
                                        name="name"
                                        id="website"
                                        placeholder="value"
                                        value={signPrice(parent.budget)}
                                        onChange={e =>
                                          this.accountBudget(
                                            e.target.value,
                                            parentIdx
                                          )
                                        }
                                        maxLength={10}
                                        disabled={
                                          parent.model.status === "active"
                                            ? false
                                            : true
                                        }
                                      />

                                      <div className="functionality-block">
                                        <div
                                          className="increase link "
                                          onClick={() =>
                                            this.accountBudget(
                                              parseInt(parent.budget) + 1,
                                              parentIdx
                                            )
                                          }
                                        >
                                          {ComonIcons.Table_clm_increase}
                                        </div>
                                        <div
                                          className="decrease link"
                                          onClick={() =>
                                            this.accountBudget(
                                              parseInt(parent.budget) - 1,
                                              parentIdx
                                            )
                                          }
                                        >
                                          {ComonIcons.Table_clm_decrease}
                                        </div>
                                      </div>
                                      {/* {this.arrowBlock(
                                      parent.budget,
                                      parentIdx,
                                      "account"
                                    )} */}
                                    </FormGroup>
                                  </td>
                                  <td className="">
                                    <Select
                                      value={this.getGoalValueAcc(
                                        parent.goal_type
                                      )}
                                      onChange={e =>
                                        this.goalOpchangeAcc(e, parentIdx)
                                      }
                                      options={goaloptions}
                                      className="custom-side-line-hide"
                                      components={{DropdownIndicator }}
                                      placeholder="value/spend"
                                      isDisabled={
                                        parent.model.status === "active"
                                          ? false
                                          : true
                                      }
                                    />
                                  </td>
                                  <td className="target custom-counter">
                                    <FormGroup className="with-function-arrow mb-0">
                                      <Input
                                        type="text"
                                        name="name"
                                        id="website"
                                        placeholder="value"
                                        value={parent.goal_value}
                                        onChange={e =>
                                          this.accountGoalChange(
                                            e.target.value,
                                            parentIdx
                                          )
                                        }
                                        disabled={
                                          parent.model.status === "active"
                                            ? false
                                            : true
                                        }
                                      />
                                      <div className="functionality-block">
                                        <div
                                          className="increase link "
                                          onClick={() =>
                                            this.accountGoalChange(
                                              parseInt(parent.goal_value) + 1,
                                              parentIdx
                                            )
                                          }
                                        >
                                          {ComonIcons.Table_clm_increase}
                                        </div>
                                        <div
                                          className="decrease link"
                                          onClick={() =>
                                            this.accountGoalChange(
                                              parseInt(parent.goal_value) - 1,
                                              parentIdx
                                            )
                                          }
                                        >
                                          {ComonIcons.Table_clm_decrease}
                                        </div>
                                      </div>
                                    </FormGroup>
                                  </td>
                                  <td className="days-checked">
                                    <div>
                                      <Checkbox
                                        color="primary"
                                        icon={
                                          <Check
                                            className="vx-icon"
                                            size={16}
                                          />
                                        }
                                        checked={parent.weekday_factors.length}
                                        onChange={() =>
                                          this.weekDayAcc(
                                            parent.weekday_factors,
                                            parentIdx
                                          )
                                        }
                                        disabled={
                                          parent.model.status === "active"
                                            ? false
                                            : true
                                        }
                                      />
                                    </div>
                                  </td>
                                  <td className="days ">
                                    {parent.weekday_factors.length ? (
                                      <>
                                        <div>
                                          <ul className="days-list with-value disabled">
                                            {parent.weekday_factors.map(
                                              (itm, idx) => {
                                                return (
                                                  <li className="days-element">
                                                    <Input
                                                      type="text"
                                                      className="form-control"
                                                      value={itm}
                                                      onChange={e =>
                                                        this.changeWeekValueAcc(
                                                          !e.target.value
                                                            ? 0
                                                            : e.target.value,
                                                          idx,
                                                          parentIdx
                                                        )
                                                      }
                                                      maxLength={4}
                                                      disabled={
                                                        parent.model.status ===
                                                        "active"
                                                          ? false
                                                          : true
                                                      }
                                                    />
                                                  </li>
                                                );
                                              }
                                            )}
                                          </ul>
                                        </div>
                                      </>
                                    ) : null}
                                  </td>
                                  <td
                                    className="days c-pointer none-text"
                                    onClick={() => {
                                      if (parent.model.status === "active") {
                                        this.setState({
                                          amount: parent.budget,
                                          dailyFactor: parent.daily_factors,
                                          dailyFactorType: "account",
                                          parentIndex: parentIdx
                                        });
                                        this.cltoggle();
                                      }
                                    }}
                                  >
                                    <span>
                                      {Object.keys(parent.daily_factors).length
                                        ? `${
                                            Object.keys(parent.daily_factors)
                                              .length
                                          } daily factors`
                                        : "None"}
                                    </span>
                                  </td>
                                </tr>
                                {parent.campaign_groups.map(
                                  (child, childIdx) => {
                                    return (
                                      <tr className="vertical-middle">
                                        <td className="main-title">
                                          <div className="tbody-main-title">
                                            <div
                                              className="block-1 trash-link"
                                              onClick={() =>
                                                parent.model.status === "active"
                                                  ? this.deleteCampaign(
                                                      parentIdx,
                                                      childIdx
                                                    )
                                                  : null
                                              }
                                            >
                                              {ComonIcons.Trashnew}
                                            </div>
                                            <div className="block-2">
                                              {this.state.selectedParentIdx ===
                                                parentIdx &&
                                              this.state.selectedChildIdx.includes(
                                                childIdx
                                              ) ? (
                                                <FormGroup className="mb-0" style={{maxWidth:'100px',minWidth:'100px'}}>
                                                  <input
                                                    type="text"
                                                    placeholder="Custom Group"
                                                    className="form-control four-size"
                                                    style={{maxWidth:'100px',minWidth:'100px'}}
                                                    disabled={
                                                      parent.model.status ===
                                                      "active"
                                                        ? false
                                                        : true
                                                    }
                                                    value={child.model.name}
                                                    onChange={e =>
                                                      this.campName(
                                                        e.target.value,
                                                        parentIdx,
                                                        childIdx
                                                      )
                                                    }
                                                    onBlur={() =>
                                                      this.setState({
                                                        selectedChildIdx: []
                                                      })
                                                    }
                                                  />
                                                </FormGroup>
                                              ) : (
                                                <div
                                                  className="like-input"
                                                  onDoubleClick={() =>
                                                    this.setState({
                                                      selectedChildIdx: [
                                                        childIdx
                                                      ],
                                                      selectedParentIdx: parentIdx
                                                    })
                                                  }
                                                >
                                                  {child.model.name}
                                                </div>
                                              )}
                                            </div>
                                            <div
                                              className="block-3"
                                              onClick={() =>
                                                parent.model.status === "active"
                                                  ? this.clientWaitClicked(
                                                      child.model
                                                        .waiting_for_client,
                                                      parentIdx,
                                                      childIdx
                                                    )
                                                  : null
                                              }
                                            >
                                              <svg
                                                width="21"
                                                height="19"
                                                viewBox="0 0 21 19"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                              >
                                                <path
                                                  d="M20.7294 15.1978L12.1156 0.912393C11.7762 0.349618 11.1572 0 10.5 0C9.84279 0 9.22374 0.349617 8.88433 0.912434L0.270516 15.1978C-0.0802085 15.7795 -0.0905854 16.5083 0.243405 17.0997C0.577477 17.6912 1.2069 18.0586 1.88612 18.0586H19.1138C19.7931 18.0586 20.4225 17.6912 20.7566 17.0997C21.0906 16.5082 21.0802 15.7794 20.7294 15.1978ZM19.5661 16.4274C19.4741 16.5902 19.3008 16.6914 19.1138 16.6914H1.88612C1.69913 16.6914 1.52584 16.5902 1.43393 16.4274C1.34197 16.2646 1.34484 16.0639 1.44135 15.9039L10.0552 1.61844C10.1487 1.46352 10.3191 1.36726 10.5 1.36726C10.6809 1.36726 10.8513 1.46352 10.9448 1.61844L19.5586 15.9039C19.6552 16.064 19.658 16.2646 19.5661 16.4274Z"
                                                  fill="#888888"
                                                />
                                                <path
                                                  d="M10.5051 5.625C9.98499 5.625 9.5791 5.90407 9.5791 6.3988C9.5791 7.90826 9.75666 10.0773 9.75666 11.5868C9.7567 11.98 10.0992 12.1449 10.5051 12.1449C10.8095 12.1449 11.2408 11.98 11.2408 11.5868C11.2408 10.0774 11.4184 7.9083 11.4184 6.3988C11.4184 5.90411 10.9998 5.625 10.5051 5.625Z"
                                                  fill="#888888"
                                                />
                                                <path
                                                  d="M10.5187 13.02C9.96064 13.02 9.54199 13.464 9.54199 13.9968C9.54199 14.5168 9.9606 14.9735 10.5187 14.9735C11.0388 14.9735 11.4828 14.5168 11.4828 13.9968C11.4828 13.464 11.0388 13.02 10.5187 13.02Z"
                                                  fill="#888888"
                                                />
                                              </svg>
                                            </div>
                                          </div>
                                        </td>
                                        <td className="budget custom-counter">
                                          <FormGroup className="with-function-arrow mb-0">
                                            <Input
                                              type="text"
                                              name="name"
                                              id="website"
                                              placeholder="value"
                                              value={signPrice(child.budget)}
                                              onChange={e =>
                                                this.accountBudgetCamp(
                                                  e.target.value,
                                                  parentIdx,
                                                  childIdx
                                                )
                                              }
                                              disabled={
                                                parent.model.status === "active"
                                                  ? false
                                                  : true
                                              }
                                            />
                                            <div className="functionality-block">
                                              <div
                                                className="increase link "
                                                onClick={() =>
                                                  this.accountBudgetCamp(
                                                    parseInt(child.budget) + 1,
                                                    parentIdx,
                                                    childIdx
                                                  )
                                                }
                                              >
                                                {ComonIcons.Table_clm_increase}
                                              </div>
                                              <div
                                                className="decrease link"
                                                onClick={() =>
                                                  this.accountBudgetCamp(
                                                    parseInt(child.budget) - 1,
                                                    parentIdx,
                                                    childIdx
                                                  )
                                                }
                                              >
                                                {ComonIcons.Table_clm_decrease}
                                              </div>
                                            </div>
                                          </FormGroup>
                                        </td>
                                        <td className="">
                                          <Select
                                            value={this.getGoalValueAcc(
                                              parent.goal_type
                                            )}
                                            onChange={e =>
                                              this.goalOpchangeCamp(
                                                e,
                                                parentIdx,
                                                childIdx
                                              )
                                            }
                                            options={goaloptions}
                                            className="custom-side-line-hide"
                                            components={{DropdownIndicator }}
                                            placeholder="value/spend"
                                            isDisabled={
                                              parent.model.status === "active"
                                                ? false
                                                : true
                                            }
                                          />
                                        </td>
                                        <td className="target custom-counter">
                                          <FormGroup className="with-function-arrow mb-0">
                                            <Input
                                              type="text"
                                              name="name"
                                              id="website"
                                              placeholder="value"
                                              value={child.goal_value}
                                              onChange={e =>
                                                this.campGoalChange(
                                                  e.target.value,
                                                  parentIdx,
                                                  childIdx
                                                )
                                              }
                                              disabled={
                                                parent.model.status === "active"
                                                  ? false
                                                  : true
                                              }
                                            />
                                            <div className="functionality-block">
                                              <div
                                                className="increase link "
                                                onClick={() =>
                                                  this.campGoalChange(
                                                    parseInt(child.goal_value) +
                                                      1,
                                                    parentIdx,
                                                    childIdx
                                                  )
                                                }
                                              >
                                                {ComonIcons.Table_clm_increase}
                                              </div>
                                              <div
                                                className="decrease link"
                                                onClick={() =>
                                                  this.campGoalChange(
                                                    parseInt(child.goal_value) -
                                                      1,
                                                    parentIdx,
                                                    childIdx
                                                  )
                                                }
                                              >
                                                {ComonIcons.Table_clm_decrease}
                                              </div>
                                            </div>
                                          </FormGroup>
                                        </td>
                                        <td className="days-checked">
                                          <div>
                                            <Checkbox
                                              color="primary"
                                              icon={
                                                <Check
                                                  className="vx-icon"
                                                  size={16}
                                                />
                                              }
                                              checked={
                                                !child.weekday_factors ||
                                                !child.weekday_factors.length
                                                  ? false
                                                  : true
                                              }
                                              onChange={() =>
                                                this.weekDayCamp(
                                                  child.weekday_factors,
                                                  parentIdx,
                                                  childIdx
                                                )
                                              }
                                              disabled={
                                                parent.model.status === "active"
                                                  ? false
                                                  : true
                                              }
                                            />
                                          </div>
                                        </td>
                                        <td className="days ">
                                          {child.weekday_factors &&
                                          child.weekday_factors.length ? (
                                            <>
                                              <div>
                                                <ul className="days-list with-value disabled">
                                                  {child.weekday_factors.map(
                                                    (itm, idx) => {
                                                      return (
                                                        <li className="days-element">
                                                          <Input
                                                            type="text"
                                                            className="form-control"
                                                            value={itm}
                                                            onChange={e =>
                                                              this.changeWeekValueCamp(
                                                                !e.target.value
                                                                  ? 0
                                                                  : e.target
                                                                      .value,
                                                                idx,
                                                                parentIdx,
                                                                childIdx
                                                              )
                                                            }
                                                            maxLength={4}
                                                            disabled={
                                                              parent.model
                                                                .status ===
                                                              "active"
                                                                ? false
                                                                : true
                                                            }
                                                          />
                                                        </li>
                                                      );
                                                    }
                                                  )}
                                                </ul>
                                              </div>
                                            </>
                                          ) : null}
                                        </td>
                                        <td
                                          className="days c-pointer none-text"
                                          onClick={() => {
                                            if (
                                              parent.model.status === "active"
                                            ) {
                                              this.setState({
                                                amount: child.budget,
                                                dailyFactor:
                                                  child.daily_factors,
                                                dailyFactorType: "camp",
                                                parentIndex: parentIdx,
                                                childIndex: childIdx
                                              });
                                              this.cltoggle();
                                            }
                                          }}
                                        >
                                          <span>
                                            {" "}
                                            {Object.keys(child.daily_factors)
                                              .length
                                              ? `${
                                                  Object.keys(
                                                    child.daily_factors
                                                  ).length
                                                } daily factors`
                                              : "None"}
                                          </span>
                                        </td>
                                      </tr>
                                    );
                                  }
                                )}
                              </>
                            );
                          })}
                        </tbody>
                      </Table>
                    </div>
                  </ModalBody>

                  <ModalFooter className="border-0">
                    <Button
                      color="transparent "
                      className="btn-custom-grey"
                      onClick={toggle}
                    >
                      {" "}
                      Cancel{" "}
                    </Button>
                    <Button color="primary" onClick={() => this.saveClicked()}>
                      Save
                    </Button>{" "}
                  </ModalFooter>
                </>
              ) : null}
            </>
          )}
        </Modal>
        {this.state.clmodal ? (
          <CalendarModal
            isOpen={this.state.clmodal}
            toggle={this.cltoggle}
            monthYear={this.state.monthYear}
            amount={this.state.amount}
            getDailyFactor={factor => this.changeDailyFactor(factor)}
            // selectedWeekFactor={}
            dailyFactor={this.state.dailyFactor}
          />
        ) : null}
      </>
    );
  }
}

const mapStateToProps = state => {
  return { tableLoader: state.loader?.tableLoader };
};
export default connect(mapStateToProps, { setTableLoader })(ChannelBudget);
