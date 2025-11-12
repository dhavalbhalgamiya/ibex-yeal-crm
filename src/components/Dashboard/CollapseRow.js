import React, { useMemo } from "react";
import { ChevronDown, ChevronRight, Check } from "react-feather";
import { Progress, Collapse, UncontrolledCollapse } from "reactstrap";
import ReactTooltip from "react-tooltip";
import ReactApexChart from "react-apexcharts";

import { history } from "../../history";
//action
import { confirm } from "../../redux/actions/apiAction/dashBoardApi";

//components
import BusinessName_clm from "../../views/business/dashboard_table_component/businessName_clm";
import Value_round_column from "../../views/business/dashboard_table_component/value_round_column";
import { ComonIcons } from "../../contents/commonIcons";

//constants
import { signPrice, numPrice } from "../../validation/numberValidation";
import facebookadsIco from "../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../assets/img/svg/bing.svg";
import adwordsIco from "../../assets/img/logo/grid-logo/adwords.png";
import {
  getActionIcon,
  getSocialIcon,
  spendDiff,
  yesterDaySpendDiff,
  goal_type,
  goal_type_tooltip,
  goal_type_tooltipForTarget,
  getPerformance,
  getPerformanceCurrent,
  goal_type_tooltipForCurrentCell,
  getchannelValue
} from "../../constant/dashboardConstant";
import { useState } from "react";
const CollapseRow = ({ summaries, cevronClicked, ...props }) => {
  const [clmodal, setClmodal] = useState(false);
  const [plusmodal, setPlusmodal] = useState(false);
  const [modal, setModal] = useState(false);
  const [popoverOpen, setPopoverOpn] = useState(false);
  const [popOverItem, setPopOverItem] = useState({});
  const [edit, setEdit] = useState(false);
  const [accountId, setAccountId] = useState("");
  const [accountType, setAccountType] = useState("");
  const [campaignId, setCampaignId] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [options, setOptions] = useState({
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
  });

  const actionClicked = (model_type, model) => {
    if (model_type === "business") {
      setBusinessId(model._id);
      return toggle();
    }
    if (model_type === "account") {
      setAccountType(model.type);
      setAccountId(model._id);
      setEdit(false);
      return plustoggle();
    }
    if (model_type === "campaign_group") {
      setEdit(true);
      setAccountId(model.account);
      setAccountType(model.type);
      setCampaignId(model._id);
      return plustoggle();
    }
  };

  const setPopoverOpen = item => {
    setPopoverOpn(false);
    setPopOverItem(item);
  };
  const setPopoverClose = () => {
    setPopoverOpen(false);
  };

  const toggle = e => {
    setModal(!modal);
  };
  const plustoggle = e => {
    setPlusmodal(!plusmodal);
  };
  const cltoggle = e => {
    setClmodal(!clmodal);
  };

  const getRowClass = (index, model_type) => {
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

  return summaries.map((itm, idx) => {
    return itm.map((item, index) => {
      return (
        <>
          <tr
            key={item.model._id}
            className={getRowClass(index, item.model_type)}
          >
            <td className="center-align business-name-column">
              <div className="d-flex align-items-center">
                {item.sub_summaries && item.sub_summaries.length ? (
                  <span className="d-inline-flex">
                    {item.selected ? (
                      <ChevronDown
                        size={25}
                        onClick={() => cevronClicked(item, idx, index)}
                      />
                    ) : (
                      <ChevronRight
                        size={25}
                        onClick={() => cevronClicked(item, idx, index)}
                      />
                    )}
                  </span>
                ) : null}
                <span className="d-inline-flex">
                  <BusinessName_clm
                    bi_cls="main"
                    ac_block={item.model_type === "business" ? "" : "d-none"}
                    plus_block={item.model_type === "account" ? "" : "d-none"}
                    edit_block={
                      item.model_type === "campaign_group" ? "" : "d-none"
                    }
                    actionIcon={getActionIcon(item.model_type)}
                    soacialIcons={
                      item.model_type === "account"
                        ? getSocialIcon(item.model.type)
                        : ""
                    }
                    actionIconClick={() =>
                      actionClicked(item.model_type, item.model)
                    }
                    data={item && item.model ? item.model : ""}
                    route={
                      item && item.model_type === "business"
                        ? () => {
                            props.setBusinessId(item.model._id);
                            localStorage.setItem(
                              "oneBusiness",
                              JSON.stringify(item.model)
                            );
                            props.setOneBusiness(item.model);
                            history.push(
                              `/businesses/${item.model._id}/details`
                            );
                          }
                        : null
                    }
                  />
                </span>
              </div>
            </td>
            <td className="text-right common-clm monthly-budget-clm  span-2 value-round-column">
              <Value_round_column
                name="budget"
                budget={item.budget}
                modelType={item.model_type}
                confirmClick={e => confirm("confirm", item.budget._id)}
                valueClass="nrm"
                value={item && item.budget ? signPrice(item.budget.budget) : ""}
              />
            </td>
            <td className="common-clm monthly-budget-clm span-1">
              <div className="progress-bar-wrapper">
                <div
                  className="progress-bar-block d-flex align-items-center"
                  data-tip={`Total Spend : $ ${Math.ceil(
                    item.metrics.spend_total - item.metrics.spend
                  )}`}
                >
                  <Progress
                    value={
                      item && item.metrics
                        ? (
                            (item.metrics.spend_total / item.budget.budget) *
                            100
                          ).toFixed(1)
                        : ""
                    }
                  />
                  <span className="percentage">
                    {item && item.metrics
                      ? isNaN(
                          (
                            (item.metrics.spend_total / item.budget.budget) *
                            100
                          ).toFixed(1)
                        ) ||
                        !isFinite(
                          (
                            (item.metrics.spend_total / item.budget.budget) *
                            100
                          ).toFixed(1)
                        )
                        ? null
                        : (
                            (item.metrics.spend_total / item.budget.budget) *
                            100
                          ).toFixed(1)
                      : 0}
                  </span>
                  <div className="value-blk">
                    $
                    {item && item.metrics
                      ? Math.ceil(item.metrics.spend_total - item.metrics.spend)
                      : ""}
                  </div>
                  <div className="increase-value red">
                    {item.model_type === "campaign_group"
                      ? null
                      : spendDiff(item.metrics)}
                  </div>
                  <div className="decrease-value red">
                    {spendDiff(item.metrics_yesterday)}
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
                    ? signPrice(Math.ceil(item.metrics_yesterday.spend))
                    : ""}
                </div>
                <div className="increase-value red">
                  {item.model_type === "campaign_group"
                    ? null
                    : yesterDaySpendDiff(item.metrics)}
                </div>
                <div className="decrease-value red">
                  {" "}
                  {yesterDaySpendDiff(item.metrics_yesterday)}
                </div>
              </div>
              <ReactTooltip />
            </td>
            <td className="text-center common-clm  performance-clm span-1">
              {item &&
              item.budget.goal_type &&
              item.model_type !== "business_group"
                ? goal_type(item.budget.goal_type)
                : item.budget.goal_type === null &&
                  item.model_type !== "business_group"
                ? "Leads"
                : ""}
            </td>
            <td
              className="text-center common-clm  performance-clm span-2"
              data-tip={goal_type_tooltip(
                item.budget.goal_type,
                item.metrics_yesterday.results
              )}
            >
              <span>
                {item && item.metrics && item.model_type !== "business_group"
                  ? signPrice(Math.ceil(item.metrics.results))
                  : ""}
              </span>
              <ReactTooltip />
            </td>
            <td
              className="text-center common-clm performance-clm span-3 value-round-column"
              data-tip={goal_type_tooltipForTarget(
                item.budget.goal_type,
                item.budget.goal_value
              )}
            >
              <Value_round_column
                name="goal"
                budget={item.budget}
                modelType={item.model_type}
                confirmClick={e => confirm("confirm_goal", item.budget._id)}
                valueClass="ib-tx-fifth w-auto"
                value={
                  item && item.budget && item.model_type !== "business_group"
                    ? getPerformance(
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
              data-tip={goal_type_tooltipForCurrentCell(
                item.budget.goal_type,
                item.metrics.ratio.toFixed(2)
              )}
            >
              <span>
                {item && item.metrics && item.model_type !== "business_group"
                  ? getPerformanceCurrent(
                      item.budget.goal_type,
                      item.metrics.ratio
                    )
                  : ""}
              </span>
              <ReactTooltip />
            </td>

            <td className="text-center common-clm action-clm checked-clm value-round-column">
              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  history.push(`/businesses/${item.model._id}/tasks`);
                }}
              >
                {item && item.model_type === "business"
                  ? item.task_count
                  : null}
              </span>
            </td>
            <td className="text-center common-clm action-clm search-bucket  span-2">
              <div className="apex-wrapper" style={{ width: "100px" }}>
                <span
                  onClick={() => {
                    history.push(`/businesses/${item.model._id}/sqr`);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {item && item.model_type === "business" ? (
                    Math.ceil(item.metrics.sqr_progress) >= 100 ? (
                      <Check size={25} />
                    ) : Math.ceil(item.metrics.sqr_progress) < 1 ? null : (
                      <ReactApexChart
                        options={options}
                        series={[Math.ceil(item.metrics.sqr_progress)]}
                        type="radialBar"
                      />
                    )
                  ) : null}
                </span>
              </div>
            </td>
            <td className="text-center common-clm  action-clm cart-bucket  span-1">
              <div className="apex-wrapper" style={{ width: "100px" }}>
                <span
                  onClick={() => {
                    history.push(`/businesses/${item.model._id}/setup`);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {item && item.model_type === "business" ? (
                    Math.ceil(item.metrics.setup_progress) >= 100 ? (
                      <Check size={25} />
                    ) : Math.ceil(item.metrics.setup_progress) < 1 ? null : (
                      <ReactApexChart
                        options={options}
                        series={[Math.ceil(item.metrics.setup_progress)]}
                        type="radialBar"
                      />
                    )
                  ) : null}
                </span>
              </div>
            </td>
            <td className="text-center common-clm  action-clm setting-clm span-1">
              <div className="apex-wrapper" style={{ width: "100px" }}>
                <span
                  onClick={() => {
                    history.push(`/businesses/${item.model._id}/merchant`);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {item && item.model_type === "business" ? (
                    Math.ceil(item.metrics.ad_extensions_progress) >= 100 ? (
                      <Check size={25} />
                    ) : Math.ceil(item.metrics.ad_extensions_progress) <
                      1 ? null : (
                      <ReactApexChart
                        options={options}
                        series={[
                          Math.ceil(item.metrics.ad_extensions_progress)
                        ]}
                        type="radialBar"
                      />
                    )
                  ) : null}
                </span>
              </div>
            </td>
            <td className="text-center common-clm action-clm speedometer value-round-column p-0">
              <div
                className="apex-wrapper"
                style={{ width: "110px" }}
                onMouseEnter={() => {
                  setPopoverOpen(item);
                }}
              >
                <div
                  className
                  id={`controlledPopover${item.model._id}`}
                  Controlled
                >
                  {item.metrics.score === 0 ? null : (
                    <ReactApexChart
                      options={options}
                      series={item && item.metrics ? [item.metrics.score] : 0}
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
  });
};

export default CollapseRow;
