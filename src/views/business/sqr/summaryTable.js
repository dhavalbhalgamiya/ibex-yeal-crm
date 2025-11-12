import React from "react";
import {
  Collapse,
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  TabContent,
  TabPane,
  Table,
  Col,
  Row,
  FormGroup,
  Label
} from "reactstrap";
import classnames from "classnames";
import { ChevronDown } from "react-feather";
import { accordion } from "../../../components/reactstrap/collapse/CollapseSourceCode";
import { ComonIcons } from "../../../contents/commonIcons";
import Select from "react-select";
import { numEn, numPrice, signNum } from "../../../validation/numberValidation";

class Accordion extends React.Component {
  increasedScore = async (item, id, type) => {
    let token = await JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    if (type === "I") {
      item[id] = +item[id] + 1;
    } else {
      if (item[id] > 0) {
        item[id] = +item[id] - 1;
      }
    }

    const data = { ...this.props.sqrStandard.standard };
    await this.props.setBusinessStandard(this.props.businessId, data);
    await this.props.getSqrStandard(token, this.props.businessId);
  };
  campaignChange = async campaigns => {
    await this.setState({ campaigns: campaigns });
    if (this.state.campaigns === null) {
      await this.setState({ campaigns: [] });
    }
    let token = await JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));

    const data = {
      ...this.props.sqrStandard.standard,
      conversion_excluded_campaigns: this.state.campaigns
    };
    await this.props.setBusinessStandard(this.props.businessId, data);
    await this.props.getSqrStandard(token, this.props.businessId);
    await this.props.mapOptions(
      this.props.sqrStandard.standard.conversion_excluded_campaigns
    );
  };

  collapseItems = [
    {
      id: 1,
      title: "SQR Summary Table",
      content: (summary, standard, scores, campaigns) => (
        <Row>
          <Col xl="7" lg="12">
            <div className="app-table summery-table-1 mt-2 horizontal-responsive-table">
              <Table bordered responsive className="businessinfo-tbl padding-td td-th-right">
                <thead>
                  <tr className="" style={{ background: "#f2f2f2" }}>
                    <th className="summary-tab-column center-align status-column font-weight-normal">
                      Status
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Imp.
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Clicks
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      CPC
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      CTR
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Cost
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Conv.
                    </th>
                    <th className=" font-weight-normal summary-tab-column center-align common-clm">
                      CPA
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Value
                    </th>
                    <th className="font-weight-normal summary-tab-column center-align common-clm">
                      Count
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="status-column">
                      <span className="block-1 data">{ComonIcons.Data}</span>
                      <span> Data</span>
                    </td>
                    <td className=" common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numEn(value.impressions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numEn(value.clicks);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numPrice(value.cpc);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return value.ctr.toFixed(2);
                            }
                          })
                        : 0}%
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return signNum(value.cost);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numEn(value.conversions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numPrice(value.cpa);
                            }
                          })
                        : 0}
                    </td>

                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return signNum(value.conversionValue);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 0) {
                              return numEn(value.count);
                            }
                          })
                        : 0}
                    </td>
                  </tr>
                  <tr>
                    <td className="status-column">
                      <span className="block-1 plus">{ComonIcons.Plus}</span>
                      <span> Added</span>
                    </td>
                    <td className=" common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numEn(value.impressions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numEn(value.clicks);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numPrice(value.cpc);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return value.ctr.toFixed(2);
                            }
                          })
                        : 0}%
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return signNum(value.cost);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numEn(value.conversions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numPrice(value.cpa);
                            }
                          })
                        : 0}
                    </td>

                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return signNum(value.conversionValue);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 1) {
                              return numEn(value.count);
                            }
                          })
                        : 0}
                    </td>
                  </tr>
                  <tr>
                    <td className="status-column">
                      <span className="block-1 minus">{ComonIcons.Minus}</span>
                      <span> Excluded</span>
                    </td>
                    <td className=" common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numEn(value.impressions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numEn(value.clicks);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numPrice(value.cpc);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return value.ctr.toFixed(2);
                            }
                          })
                        : 0}%
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return signNum(value.cost);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numEn(value.conversions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numPrice(value.cpa);
                            }
                          })
                        : 0}
                    </td>

                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return signNum(value.conversionValue);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 2) {
                              return numEn(value.count);
                            }
                          })
                        : 0}
                    </td>
                  </tr>
                  <tr>
                    <td className="status-column">
                      <span className="block-1 follow-up">
                        {ComonIcons.RightArrow}
                      </span>
                      <span> Follow up</span>
                    </td>
                    <td className=" common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numEn(value.impressions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numEn(value.clicks);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numPrice(value.cpc);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return value.ctr.toFixed(2);
                            }
                          })
                        : 0}%
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return signNum(value.cost);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numEn(value.conversions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numPrice(value.cpa);
                            }
                          })
                        : 0}
                    </td>

                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return signNum(value.conversionValue);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 3) {
                              return numEn(value.count);
                            }
                          })
                        : 0}
                    </td>
                  </tr>
                  <tr>
                    <td className="status-column">
                      <span className="block-1 brand">
                        {ComonIcons.brandbucket}
                      </span>
                      <span>Brand</span>
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                      %
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                    <td className="common-clm">
                    </td>
                  </tr>

                  <tr>
                    <td className="status-column">
                      <span className="block-1 competition">
                        {ComonIcons.Star}
                      </span>
                      <span> Competition</span>
                    </td>
                    <td className=" common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numEn(value.impressions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numEn(value.clicks);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numPrice(value.cpc);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return value.ctr.toFixed(2);
                            }
                          })
                        : 0}%
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return signNum(value.cost);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numEn(value.conversions);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numPrice(value.cpa);
                            }
                          })
                        : 0}
                    </td>

                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return signNum(value.conversionValue);
                            }
                          })
                        : 0}
                    </td>
                    <td className="common-clm">
                      {summary.length
                        ? summary.map((value, idx) => {
                            if (value.status === 4) {
                              return numEn(value.count);
                            }
                          })
                        : 0}
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </Col>
          <Col lg="12" xl="5">
            <div className="app-table summery-table-2 mt-2 horizontal-responsive-table">
              <Table bordered responsive className="businessinfo-tbl padding-td">
                <thead>
                  <tr className="" style={{ background: "#f2f2f2" }}>
                    <th className="summary-tab-column common-clm font-weight-normal">
                      Data Range
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Imp.
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Clicks
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Cost
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Conv.
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Weight.
                    </th>
                    <th className="summary-tab-column common-clm center-align font-weight-normal">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="common-clm first-ch">All Time</td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.ALL_TIME.impressions
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "impressions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "impressions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.ALL_TIME.clicks
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "clicks",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "clicks",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard ? standard.standard.ALL_TIME.cost : 0}%{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "cost",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "cost",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.ALL_TIME.conversions
                        : 0}
                      % (
                      {standard.standard
                        ? standard.scores.ALL_TIME.conversions.toFixed(2)
                        : 0}
                      ){" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "conversions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.ALL_TIME,
                              "conversions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.ALL_TIME.impressions +
                            standard.scores.ALL_TIME.clicks +
                            standard.scores.ALL_TIME.cost +
                            standard.scores.ALL_TIME.conversions
                          ).toFixed(2)
                        : 0}%
                    </td>
                    <td className="common-clm center-align">
                      {scores.ALL_TIME}%
                    </td>
                  </tr>
                  <tr>
                    <td className="common-clm first-ch">Last 60 Days</td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_60_DAYS.impressions
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "impressions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "impressions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_60_DAYS.clicks
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "clicks",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "clicks",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_60_DAYS.cost
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "cost",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "cost",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_60_DAYS.conversions
                        : 0}
                      %(
                      {standard.standard
                        ? standard.scores.LAST_60_DAYS.conversions.toFixed(2)
                        : 0}
                      ){" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "conversions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_60_DAYS,
                              "conversions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.LAST_60_DAYS.impressions +
                            standard.scores.LAST_60_DAYS.clicks +
                            standard.scores.LAST_60_DAYS.cost +
                            standard.scores.LAST_60_DAYS.conversions
                          ).toFixed(2)
                        : 0}
                        %
                    </td>
                    <td className="common-clm center-align">
                      {scores.LAST_60_DAYS}%
                    </td>
                  </tr>
                  <tr>
                    <td className="common-clm first-ch">Last 30 Days</td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_30_DAYS.impressions
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "impressions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "impressions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_30_DAYS.clicks
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "clicks",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "clicks",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_30_DAYS.cost
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "cost",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "cost",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_30_DAYS.conversions
                        : 0}
                      %(
                      {standard.standard
                        ? standard.scores.LAST_30_DAYS.conversions.toFixed(2)
                        : 0}
                      ){" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "conversions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_30_DAYS,
                              "conversions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.LAST_30_DAYS.impressions +
                            standard.scores.LAST_30_DAYS.clicks +
                            standard.scores.LAST_30_DAYS.cost +
                            standard.scores.LAST_30_DAYS.conversions
                          ).toFixed(2)
                        : 0}%
                    </td>
                    <td className="common-clm center-align">
                      {scores.LAST_30_DAYS}%
                    </td>
                  </tr>
                  <tr>
                    <td className="common-clm first-ch">Last 14 Days</td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_14_DAYS.impressions
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "impressions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "impressions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_14_DAYS.clicks
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "clicks",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "clicks",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_14_DAYS.cost
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "cost",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "cost",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_14_DAYS.conversions
                        : 0}
                      %(
                      {standard.standard
                        ? standard.scores.LAST_14_DAYS.conversions.toFixed(2)
                        : 0}
                      ){" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "conversions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_14_DAYS,
                              "conversions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.LAST_14_DAYS.impressions +
                            standard.scores.LAST_14_DAYS.clicks +
                            standard.scores.LAST_14_DAYS.cost +
                            standard.scores.LAST_14_DAYS.conversions
                          ).toFixed(2)
                        : 0}%
                    </td>
                    <td className="common-clm center-align">
                      {scores.LAST_14_DAYS}%
                    </td>
                  </tr>
                  <tr>
                    <td className="common-clm first-ch">Last 7 Days</td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_7_DAYS.impressions
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "impressions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "impressions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_7_DAYS.clicks
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "clicks",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "clicks",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_7_DAYS.cost
                        : 0}
                      %{" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "cost",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "cost",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm red center-align">
                      {standard.standard
                        ? standard.standard.LAST_7_DAYS.conversions
                        : 0}
                      %(
                      {standard.standard
                        ? standard.scores.LAST_7_DAYS.conversions.toFixed(2)
                        : 0}
                      ){" "}
                      <div className="functionality-block">
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "conversions",
                              "I"
                            )
                          }
                        >
                          {ComonIcons.UpArrowSort}
                        </span>
                        <span
                          className="blk"
                          onClick={() =>
                            this.increasedScore(
                              standard.standard.LAST_7_DAYS,
                              "conversions",
                              "D"
                            )
                          }
                        >
                          {ComonIcons.DownArrowSort}
                        </span>
                      </div>
                    </td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.LAST_7_DAYS.impressions +
                            standard.scores.LAST_7_DAYS.clicks +
                            standard.scores.LAST_7_DAYS.cost +
                            standard.scores.LAST_7_DAYS.conversions
                          ).toFixed(2)
                        : 0}%
                    </td>
                    <td className="common-clm center-align">
                      {scores.LAST_7_DAYS}%
                    </td>
                  </tr>
                  <tr>
                    <td colSpan="4">All Converted MINUS Excluded</td>
                    <td className="common-clm center-align">Total</td>
                    <td className="common-clm center-align">
                      {standard.standard
                        ? (
                            standard.scores.LAST_7_DAYS.impressions +
                            standard.scores.LAST_7_DAYS.clicks +
                            standard.scores.LAST_7_DAYS.cost +
                            standard.scores.LAST_7_DAYS.conversions +
                            standard.scores.LAST_14_DAYS.impressions +
                            standard.scores.LAST_14_DAYS.clicks +
                            standard.scores.LAST_14_DAYS.cost +
                            standard.scores.LAST_14_DAYS.conversions +
                            standard.scores.LAST_30_DAYS.impressions +
                            standard.scores.LAST_30_DAYS.clicks +
                            standard.scores.LAST_30_DAYS.cost +
                            standard.scores.LAST_30_DAYS.conversions +
                            standard.scores.LAST_60_DAYS.impressions +
                            standard.scores.LAST_60_DAYS.clicks +
                            standard.scores.LAST_60_DAYS.cost +
                            standard.scores.LAST_60_DAYS.conversions +
                            standard.scores.ALL_TIME.impressions +
                            standard.scores.ALL_TIME.clicks +
                            standard.scores.ALL_TIME.cost +
                            standard.scores.ALL_TIME.conversions
                          ).toFixed(2)
                        : 0}
                      %
                    </td>
                    <td className="common-clm center-align">{scores.total}%</td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </Col>
          <Col sm="12">
            <FormGroup className="mt-17 mb-0">
              <div className="main-data-col">
                <div className="first-col-data">
                  <Label for="exampleEmail" className="text-black">
                    Conversion Excluded Campaigns
                  </Label>
                </div>
                <div className="second-col-data">
                  <Select
                    isMulti
                    name="colors"
                    className="React"
                    classNamePrefix="select"
                    options={campaigns}
                    value={campaigns}
                    onChange={this.campaignChange}
                  />
                </div>
              </div>
            </FormGroup>
          </Col>
        </Row>
      )
    }
  ];
  state = {
    activeTab: "1",
    collapseID: "",
    status: "Closed",
    weights: {},
    data: 0,
    campaigns: []
  };

  toggleTab = tab => {
    if (this.state.activeTab !== tab) {
      this.setState({ activeTab: tab });
    }
  };

  toggleCollapse = collapseID => {
    this.setState(prevState => ({
      collapseID: prevState.collapseID !== collapseID ? collapseID : ""
    }));
  };
  onEntered = id => {
    if (id === this.state.collapseID) this.setState({ status: "Opened" });
  };
  onEntering = id => {
    if (id === this.state.collapseID) this.setState({ status: "Opening..." });
  };

  onExited = id => {
    if (id === this.state.collapseID) this.setState({ status: "Closed" });
  };

  onExiting = id => {
    if (id === this.state.collapseID) this.setState({ status: "Closing..." });
  };
  componentDidMount = async () => {
  };

  render() {
    const accordionItems = this.collapseItems.map(collapseItem => {
      return (
        <Card
          key={collapseItem.id}
          className={classnames({
            "collapse-collapsed":
              this.state.status === "Closed" &&
              this.state.collapseID === collapseItem.id,
            "collapse-shown":
              this.state.status === "Opened" &&
              this.state.collapseID === collapseItem.id,
            closing:
              this.state.status === "Closing..." &&
              this.state.collapseID === collapseItem.id,
            opening:
              this.state.status === "Opening..." &&
              this.state.collapseID === collapseItem.id
          })}
        >
          <div className="card-head-main-block align-items-center">
            <CardHeader className="p-0">
              <div className="w-auto">
                <CardTitle
                  className="lead collapse-title collapsed w-auto h4"
                  onClick={() => this.toggleCollapse(collapseItem.id)}
                >
                  <ChevronDown
                    size={22}
                    className="collapse-icon mr-1 ib-tx-primary"
                  />
                  {collapseItem.title}
                </CardTitle>
              </div>
            </CardHeader>
            <div className="d-inline-flex score-title ">
              <h4 className="mb-0">
                Score{" "}
                <span className="ib-tx-primary f-bold">
                  {this.props.scores && this.props.scores.total
                    ? this.props.scores.total
                    : 0}
                  %
                </span>
              </h4>
            </div>
          </div>
          <Collapse
            isOpen={collapseItem.id === this.state.collapseID}
            onEntering={() => this.onEntering(collapseItem.id)}
            onEntered={() => this.onEntered(collapseItem.id)}
            onExiting={() => this.onExiting(collapseItem.id)}
            onExited={() => this.onExited(collapseItem.id)}
          >
            <CardBody className="p-0">
              {this.props.sqrSummary &&
              this.props.sqrStandard &&
              this.props.sqrStandard.scores &&
              this.props.scores
                ? collapseItem.content(
                    this.props.sqrSummary,
                    this.props.sqrStandard,
                    this.props.scores,
                    this.props.campaigns
                  )
                : null}
            </CardBody>
          </Collapse>
        </Card>
      );
    });

    return (
      <React.Fragment>
        <Card>
          <CardBody className="sql-summary-table">
            <TabContent activeTab={this.state.activeTab}>
              <TabPane tabId="1">
                <div className="vx-collapse collapse-bordered">
                  {accordionItems}
                </div>
              </TabPane>
              <TabPane className="component-code" tabId="2">
                {accordion}
              </TabPane>
            </TabContent>
          </CardBody>
        </Card>
      </React.Fragment>
    );
  }
}
export default Accordion;
