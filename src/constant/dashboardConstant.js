import { signPrice, numPrice } from "../validation//numberValidation";
import facebookadsIco from "../assets//img/logo/grid-logo/facebookads.png";
import bingadsIco from "../assets/img/svg/bing.svg";
import adwordsIco from "../assets/img/logo/grid-logo/adwords.png";
import { ComonIcons } from "../contents/commonIcons";

export const progressColor = (budget, current, target) => {
  let dt = new Date();
  let currentDay = dt.getDate();
  let month = dt.getMonth() + 1;
  let year = dt.getFullYear();
  let daysInMonth = new Date(year, month, 0).getDate();
  let warning = -0.749 * budget ** -0.226 * 100;
  let success = 10 - 10 * (currentDay / (daysInMonth - 1));
  let value = ((current - target) / target) * 100;
  if (value <= warning * (1 + success / 100)) {
    return "red";
  }
  if (value <= (warning / 2) * (1 + success / 100)) {
    return "orange";
  }
  if (value <= 4 * (1 + success / 100)) {
    return "black";
  }
  if (value <= 7 * (1 + success / 100)) {
    return "orange";
  }
  return "red";
};

export const getActionIcon = model_type => {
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

export const getSocialIcon = type => {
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

export const spendDiff = metrics => {
  let current = Math.ceil(metrics.spend_total);
  let target = Math.ceil(metrics.planned_spend);
  let diff = ((current - target) / target) * 100;
  if (isNaN(diff)) {
    return null;
  }
  return `${Math.ceil(diff)}%`;
};

export const yesterDaySpendDiff = metrics => {
  let current = Math.ceil(metrics.spend);
  let target = Math.ceil(metrics.pace);
  let diff = ((current - target) / target) * 100;
  if (isNaN(diff)) {
    return null;
  }
  return `${Math.ceil(diff)}%`;
};

export const goal_type = props => {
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

export const goal_type_tooltip = (props, data) => {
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
export const goal_type_tooltipForTarget = (props, data) => {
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

export const getPerformance = (props, data) => {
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

export const getPerformanceCurrent = (props, data) => {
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
export const goal_type_tooltipForCurrentCell = (props, data) => {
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
export const getchannelValue = () => {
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
