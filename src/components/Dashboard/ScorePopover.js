import React from "react";
import { Popover, PopoverBody, Table } from "reactstrap";
import { numEn, signNum, signPrice } from "../../validation/numberValidation";

const ScorePopOver = ({ item, isOpen, toggle, toggleIn }) => {
  const [tab, setTab] = React.useState("yesterday");
  const [matrixData, setMatrixData] = React.useState(item.metrics_yesterday);
  const selectTab = tab => {
    if (tab === "today") {
      setTab("today");
      setMatrixData(item.metrics);
    }
    if (tab === "yesterday") {
      setTab("yesterday");
      setMatrixData(item.metrics_yesterday);
    }
  };

  const getDiff = () => {
    if (tab === "yesterday") {
      let target = Math.ceil(item.metrics_yesterday.planned_spend);
      let current = Math.ceil(item.metrics_yesterday.spend_total);
      let diff = ((current - target) / target) * 100;
      return `${Math.ceil(diff)}%`;
    }
    let target = Math.ceil(item.metrics.planned_spend);
    let current = Math.ceil(item.metrics.spend_total);
    let diff = ((current - target) / target) * 100;
    return `${Math.ceil(diff)}%`;
  };
  const getDiffSpend = () => {
    if (tab === "yesterday") {
      let target = Math.ceil(item.metrics_yesterday.pace);
      let current = Math.ceil(item.metrics_yesterday.spend);
      let diff = ((current - target) / target) * 100;
      return `${Math.ceil(diff)}%`;
    }
    let target = Math.ceil(item.metrics.pace);
    let current = Math.ceil(item.metrics.spend);
    let diff = ((current - target) / target) * 100;
    return `${Math.ceil(diff)}%`;
  };

  const getCpaDiff = (target, current) => {
    let diff = ((current - target) / target) * 100;
    return `${Math.ceil(diff)}%`;
  };

  const getCpaLevel = (target, current) => {
    let diff = getCpaDiff(target, current);
    if (Math.sign(diff.split("%")[0]) === -1) {
      return "Danger";
    }
    if (Math.sign(diff.split("%")[0]) === 1) {
      return "Sucess";
    } else return "NoneSet";
  };
  const getScoreLevel = (spend = "") => {
    let diff = spend ? getDiffSpend() : getDiff();
    if (Math.sign(diff.split("%")[0]) === -1) {
      return "Danger";
    }
    if (Math.sign(diff.split("%")[0]) === 1) {
      return "Sucess";
    } else return "NoneSet";
  };
  return (
    <Popover
      placement="left"
      target={`controlledPopover${item.model._id}`}
      isOpen={isOpen}
      toggle={toggle}
      className="popover-block"
    >
      <PopoverBody onMouseLeave={toggleIn}>
        <div className="main-header">
          <ul className="header-list-block">
            <li
              className="header-tab-element"
              onClick={() => selectTab("yesterday")}
            >
              <div
                className={`tab-link c-pointer ${
                  tab === "yesterday" ? "active" : " "
                }`}
              >
                Yesterday
              </div>
            </li>
            <li
              className="header-tab-element"
              onClick={() => selectTab("today")}
            >
              <div
                className={`tab-link c-pointer ${
                  tab === "today" ? "active" : " "
                }`}
              >
                Today
              </div>
            </li>
          </ul>
        </div>
        <div className>
          <Table bordered responsive className="mb-0">
            <thead className="table-head-title">
              <tr>
                <th rowspan="2" className="side-title-column"></th>
                <th rowspan="2" className="weight-clm">
                  Weight
                </th>
                <th rowspan="2" className="target-clm">
                  Target
                </th>
                <th rowspan="2" className="current-clm">
                  Current
                </th>
                <th rowspan="2" className="diff-clm">
                  Diff
                </th>
                <th colSpan="2" className="tollerence-main-clm">
                  Tolerance
                </th>
                <th rowspan="2" className="current-score-clm">
                  Current <br />
                  Score Level
                </th>
                <th rowspan="2" className="score-clm">
                  Score
                </th>
              </tr>
              <tr>
                <th className="tollerence-first-clm">Good</th>
                <th className="tollerence-second-clm">Mid</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="side-title-column">Total Spend</td>
                <td className="weight-clm">35%</td>
                <td className="target-clm">
                  {item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? `${signPrice(
                        Math.ceil(item.metrics_yesterday.planned_spend)
                      )}`
                    : `${signPrice(Math.ceil(item.metrics.planned_spend))}`}
                </td>
                <td className="current-clm">
                  {item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? `${signPrice(
                        Math.ceil(item.metrics_yesterday.spend_total)
                      )}`
                    : `${signPrice(Math.ceil(item.metrics.spend_total))}`}
                </td>
                <td className="diff-clm">
                  {item.model_type === "business" ? "" : getDiff()}
                </td>
                <td className="tollerence-first-clm">
                  {item.model_type === "business" ? "" : "7%"}{" "}
                </td>
                <td className="tollerence-second-clm">
                  {item.model_type === "business"
                    ? ""
                    : `${
                        Math.round(
                          -0.749 * item.budget.budget ** -0.226 * 1000
                        ) / 10
                      }%`}{" "}
                </td>
                <td className="current-score-clm">
                  {item.model_type === "business" ? "" : getScoreLevel()}
                </td>
                <td className="score-clm">15%</td>
              </tr>
              <tr>
                <td className="side-title-column">Spend Yesterday</td>
                <td className="weight-clm">7%</td>
                <td className="target-clm">
                  {item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? `${signPrice(Math.ceil(item.metrics_yesterday.pace))}`
                    : `${signPrice(Math.ceil(item.metrics.pace))}`}
                </td>
                <td className="current-clm">
                  {item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? `${signPrice(Math.ceil(item.metrics_yesterday.spend))}`
                    : `${signPrice(Math.ceil(item.metrics.spend))}`}
                </td>
                <td className="diff-clm">
                  {item.model_type === "business" ? "" : getDiffSpend()}
                </td>
                <td className="tollerence-first-clm">
                  {" "}
                  {item.model_type === "business" ? "" : "10%"}{" "}
                </td>
                <td className="tollerence-second-clm">
                  {item.model_type === "business" ? "" : "20%"}{" "}
                </td>
                <td className="current-score-clm">
                  {item.model_type === "business"
                    ? ""
                    : getScoreLevel("yesterDay")}
                </td>
                <td className="score-clm">0.0%</td>
              </tr>
              <tr>
                <td className="side-title-column">
                  CPA
                  {/* {item.model_type === "business_group" ? "CPA" : "RPC"} */}
                </td>
                <td className="weight-clm">30%</td>
                <td className="target-clm">
                  {item.model_type === "business_group" ||
                  item.model_type === "business"
                    ? ""
                    : item.budget.goal_value.toFixed(2)}
                </td>
                <td className="current-clm">
                  {item.model_type === "business_group" ||
                  item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? `${item.metrics_yesterday.ratio.toFixed(2)}`
                    : `${item.metrics.ratio.toFixed(2)}`}
                </td>
                <td className="diff-clm minus">
                  {item.model_type === "business_group" ||
                  item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? getCpaDiff(
                        item.budget.goal_value.toFixed(2),
                        item.metrics_yesterday.ratio.toFixed(2)
                      )
                    : getCpaDiff(
                        item.budget.goal_value.toFixed(2),
                        item.metrics.ratio.toFixed(2)
                      )}
                </td>
                <td className="tollerence-first-clm">
                  {item.model_type === "business" ? "" : "0.0%"}{" "}
                </td>
                <td className="tollerence-second-clm">
                  {item.model_type === "business" ? "" : "10%"}{" "}
                </td>
                <td className="current-score-clm">
                  {item.model_type === "business_group" ||
                  item.model_type === "business"
                    ? ""
                    : tab === "yesterday"
                    ? getCpaLevel(
                        item.budget.goal_value.toFixed(2),
                        item.metrics_yesterday.ratio.toFixed(2)
                      )
                    : getCpaLevel(
                        item.budget.goal_value.toFixed(2),
                        item.metrics.ratio.toFixed(2)
                      )}
                </td>
                <td className="score-clm">0.0%</td>
              </tr>
              {item.model_type === "business" ? (
                <>
                  <tr>
                    <td className="side-title-column">Setup</td>
                    <td className="weight-clm">20</td>
                    <td className="target-clm">100%</td>
                    <td className="current-clm">
                      {tab === "yesterday"
                        ? item.metrics_yesterday.setup_progress
                        : item.metrics.setup_progress}
                      %
                    </td>
                    <td className="diff-clm"></td>
                    <td className="tollerence-first-clm"></td>
                    <td className="tollerence-second-clm"></td>
                    <td className="current-score-clm"></td>
                    <td className="score-clm">19.8%</td>
                  </tr>
                  <tr>
                    <td className="side-title-column">Tasks</td>
                    <td className="weight-clm">8</td>
                    <td className="target-clm">0</td>
                    <td className="current-clm">
                      {tab === "yesterday"
                        ? item.metrics_yesterday.overdue_task_count
                        : item.metrics.overdue_task_count}
                    </td>
                    <td className="diff-clm"></td>
                    <td className="tollerence-first-clm"></td>
                    <td className="tollerence-second-clm"></td>
                    <td className="current-score-clm"></td>
                    <td className="score-clm">8.0%</td>
                  </tr>
                  <tr>
                    <td className="side-title-column">SQR</td>
                    <td className="weight-clm">15</td>
                    <td className="target-clm">100%</td>
                    <td className="current-clm">
                      {tab === "yesterday"
                        ? item.metrics_yesterday.sqr_progress.toFixed(1)
                        : item.metrics.sqr_progress.toFixed(1)}
                      %
                    </td>
                    <td className="diff-clm"></td>
                    <td className="tollerence-first-clm"></td>
                    <td className="tollerence-second-clm"></td>
                    <td className="current-score-clm"></td>
                    <td className="score-clm">12.8%</td>
                  </tr>
                  <tr>
                    <td className="side-title-column">Ad Extentions</td>
                    <td className="weight-clm">5</td>
                    <td className="target-clm">100%</td>
                    <td className="current-clm">
                      {tab === "yesterday"
                        ? item.metrics_yesterday.ad_extensions_progress.toFixed(
                            1
                          )
                        : item.metrics.ad_extensions_progress.toFixed(1)}
                      %
                    </td>
                    <td className="diff-clm"></td>
                    <td className="tollerence-first-clm"></td>
                    <td className="tollerence-second-clm"></td>
                    <td className="current-score-clm"></td>
                    <td className="score-clm">4.3%</td>
                  </tr>
                </>
              ) : null}
              <tr>
                <td className="side-title-column"></td>
                <td className="weight-clm"></td>
                <td className="target-clm"></td>
                <td className="current-clm"></td>
                <td className="diff-clm"></td>
                <td className="tollerence-first-clm"></td>
                <td className="tollerence-second-clm"></td>
                <td className="current-score-clm"></td>
                <td className="score-clm custom-column-block">84.8%</td>
              </tr>
            </tbody>
          </Table>
        </div>
      </PopoverBody>
    </Popover>
  );
};

export default ScorePopOver;
