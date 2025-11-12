import React from "react";
import { connect } from "react-redux";
import { Check, ArrowDown, ArrowUp } from "react-feather";
import Select from "react-select";
import "flatpickr/dist/themes/material_blue.css";
import { Helmet } from "react-helmet";
import moment from "moment";
import ReactTooltip from "react-tooltip";
import {
  getSqrStandard,
  getSqrScoreMetricPercents,
  getSqr,
  getNgram,
  handleSyncs,
  getSqrReport,
  setBusinessStandard,
  handleNegativeKeywords,
  updateSQR
} from "../../../redux/actions/apiAction/sqrApi";

import { getAccounts } from "../../../redux/actions/apiAction/accountsApi";
import SummaryTable from "./summaryTable";
import Checkbox from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Card, CardBody, Input, Table } from "reactstrap";
import { ComonIcons } from "../../../contents/commonIcons";
import ActionButton from "../../../components/ActionButton/ActionButton";
import Navbar from "../../../components/SQRNavbar/Navbar";
import SQRPagination from "../../../components/Pagination/SQRPagination";
import SecondaryHead from "../../../components/TableHead/SecondaryHead";
import SqrHead from "../../../components/SqrHead/SqrHead";

//constants
import {
  SELECT_OPTIONS_ARROW,
  SELECT_OPTIONS_ADS,
  SELECT_OPTIONS_INDEX
} from "../../../constant/choices";
import { API_ROOT_IP } from "../../../constant/config";
import { numEn, numPrice, signNum } from "../../../validation/numberValidation";

class Sqr extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      refresh: false,
      dateRange: "ALL_TIME",
      page: 1,
      orderKey: "impressions",
      order: "descend",
      filters: "",
      NGramSummary: [],
      SQRSummary: [],
      dataSetNGram: {},
      dataSetSQR: {},
      totalNGram: [],
      totalSQRSummary: [],
      ngramPercentage: [],
      sqrPercentage: [],
      status: 0,
      serviceType: ["ADWORDS", "BINGADS"],
      dateRangeSQR: "ALL_TIME",
      pageSQR: 1,
      orderKeySQR: "impressions",
      orderSQR: "descend",
      filtersSQR: "",
      statusSQR: 0,
      serviceTypeSQR: ["ADWORDS", "BINGADS"],
      period: { key: 0, value: "ALL_TIME" },
      navServiceType: ["ADWORDS", "BINGADS"],
      allKeywords: false,
      allKeywordsSQR: false,
      searchNgram: "",
      searchSQR: "",
      count1: false,
      count2: false,
      count3: false,
      wordCounts: [],
      changedValue: { id: "", type: "", value: 0 },
      defaultOption: { value: "gt", label: ">" },
      impOp: { value: "gte", label: "≥" },
      clicksOp: { value: "gte", label: "≥" },
      cpcOp: { value: "gte", label: "≥" },
      ctrOp: { value: "gte", label: "≥" },
      cpaOp: { value: "gte", label: "≥" },
      costOp: { value: "gte", label: "≥" },
      conversionsOp: { value: "gte", label: "≥" },
      valueOp: { value: "gte", label: "≥" },
      impInp: "",
      clicksInp: "",
      cpcInp: "",
      ctrInp: "",
      cpaInp: "",
      costInp: "",
      conversionsInp: "",
      valueInp: "",
      impSQROp: { value: "gte", label: "≥" },
      clicksSQROp: { value: "gte", label: "≥" },
      cpcSQROp: { value: "gte", label: "≥" },
      ctrSQROp: { value: "gte", label: "≥" },
      cpaSQROp: { value: "gte", label: "≥" },
      costSQROp: { value: "gte", label: "≥" },
      conversionsSQROp: { value: "gte", label: "≥" },
      valueSQROp: { value: "gte", label: "≥" },
      impSQRInp: "",
      clicksSQRInp: "",
      cpcSQRInp: "",
      ctrSQRInp: "",
      cpaSQRInp: "",
      costSQRInp: "",
      conversionsSQRInp: "",
      valueSQRInp: "",
      edgeSQR: { value: "", label: ComonIcons.dashed },
      microsoftSQR: { value: "", label: ComonIcons.dashed },
      indexNgram: { value: "", label: ComonIcons.dashed },
      indexSQR: { value: "", label: ComonIcons.dashed },
      undoList: [],
      undoListSQR: [],
      syncTime: this.props.syncData.refreshDate,
      googleAd: "",
      microsoft: "",
      nCurrentPage: 1,
      nTotalPage: 1,
      sCurrentPage: 1,
      sTotalPage: 1,
      campaigns: [],
      businessId: window.location.pathname
        .split("/businesses/")[1]
        .split("/")[0],
      scores: {},
      ngramButtonValues: [],
      sqrButtonValues: [],
      nav: false,
      sqrDataError: "",
      ngramDataError: ""
    };
  }
  componentDidMount = async () => {
    window.addEventListener("scroll", this.handleScroll);
    let token = await JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));
    let params = this.getNgramParams();
    let paramsSQR = this.getSqrParams();
    await this.props.getSqrStandard(token, this.state.businessId);
    await this.props.getSqrScoreMetricPercents(this.state.businessId);
    this.setState({ sqrDataError: "Loading..." });
    await this.props.getSqr(this.state.businessId, paramsSQR);
    this.setState({ sqrDataError: "No data available" });
    this.setState({ ngramDataError: "Loading..." });
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ ngramDataError: "No data available" });
    await this.setState({
      NGramSummary: this.props.NGramSummary,
      SQRSummary: this.props.SQRSummary
    });
    if (
      this.props.SQRStandard &&
      this.props.SQRStandard.standard &&
      this.props.SQRStandard.standard.conversion_excluded_campaigns
    ) {
      this.mapOptions(
        this.props.SQRStandard.standard.conversion_excluded_campaigns
      );
    }
    await this.scoreCalculation();
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
    await this.actionButtonValues("sqr");
  };

  getNgramParams = () => {
    let params = {};
    params.q = {};
    params.q.dateRange = this.state.period.value;
    params.q.page = this.state.nCurrentPage;
    params.q.filters = this.getNgramFilters();
    params.q.orderKey = this.state.orderKey;
    params.q.order = this.state.order;
    return { ...params };
  };

  getSqrParams = () => {
    let params = {};
    params.q = {};
    params.q.dateRange = this.state.period.value;
    params.q.page = this.state.sCurrentPage;
    params.q.filters = this.getSqrFilters();
    params.q.orderKey = this.state.orderKeySQR;
    params.q.order = this.state.orderSQR;
    return { ...params };
  };

  getNgramFilters = () => {
    let filters = {
      status: this.state.status,
      service: [...this.state.navServiceType],
      term: this.state.searchNgram,
      calculated: this.state.indexNgram.value,
      impressions: [this.state.impOp.value, this.state.impInp],
      clicks: [this.state.clicksOp.value, this.state.clicksInp],
      cpc: [this.state.cpcOp.value, this.state.cpcInp],
      ctr: [this.state.ctrOp.value, this.state.ctrInp],
      cost: [this.state.costOp.value, this.state.costInp],
      cpa: [this.state.cpaOp.value, this.state.cpaInp],
      conversions: [this.state.conversionsOp.value, this.state.conversionsInp],
      conversionValue: [this.state.valueOp.value, this.state.valueInp]
    };
    if (this.state.wordCounts.length > 0) {
      filters.termWordCount = [...this.state.wordCounts];
    }
    return { ...filters };
  };

  getSqrFilters = () => {
    return {
      status: this.state.statusSQR,
      service: [...this.state.navServiceType],
      term: this.state.searchSQR,
      calculated: this.state.indexSQR.value,
      impressions: [this.state.impSQROp.value, this.state.impSQRInp],
      clicks: [this.state.clicksSQROp.value, this.state.clicksSQRInp],
      cpc: [this.state.cpcSQROp.value, this.state.cpcSQRInp],
      ctr: [this.state.ctrSQROp.value, this.state.ctrSQRInp],
      cost: [this.state.costSQROp.value, this.state.costSQRInp],
      cpa: [this.state.cpaSQROp.value, this.state.cpaSQRInp],
      conversions: [
        this.state.conversionsSQROp.value,
        this.state.conversionsSQRInp
      ],
      conversionValue: [this.state.valueSQROp.value, this.state.valueSQRInp],
      googleAdsPresence: this.state.edgeSQR.value,
      bingAdsPresence: this.state.microsoftSQR.value
    };
  };
  getInitials = str => {
    const results = [];
    const wordArray = str.split(" ");
    wordArray.forEach(e => {
      results.push(e[0]);
    });
    return results.join("");
  };
  getUser = id => {
    if (id) {
      let selectedUser = [];
      JSON.parse(localStorage.getItem("activeUsers")).map(i => {
        if (i._id === id) {
          selectedUser[0] = i.image_small
            ? `${API_ROOT_IP}/media/${i.image_small}`
            : this.getInitials(
                `${i.first_name} ${i.last_name ? i.last_name : " "}`
              );
          selectedUser[1] = `${i.first_name} ${
            i.last_name ? i.last_name : " "
          }`;
        }
      });
      return selectedUser;
    } else {
      return [" ", " "];
    }
  };
  componentWillUnmount = async () => {
    await window.removeEventListener("scroll", this.handleScroll);
  };
  handleScroll = () => {
    if (window.pageYOffset > 80) {
      if (!this.state.nav) {
        this.setState({ nav: true });
      }
    } else {
      if (this.state.nav) {
        this.setState({ nav: false });
      }
    }
  };
  mapOptions = async list => {
    let data = list.map(value => {
      return { value: value, label: value };
    });

    if (data.length > 0) {
      await this.setState({ campaigns: data });
    }
  };
  actionButtonValues = async type => {
    let values = [];
    if (type === "ngram") {
      if (this.props.NGramSummary && this.props.NGramSummary.length > 0) {
        this.props.NGramSummary.map(value => {
          values[value.status] = value.count;
        });
      }
      await this.setState({ ngramButtonValues: values });
    } else {
      if (this.props.SQRSummary && this.props.SQRSummary.length > 0) {
        this.props.SQRSummary.map(value => {
          values[value.status] = value.count;
        });
      }
      await this.setState({ sqrButtonValues: values });
    }
  };

  scoreCalculation = async () => {
    const res = { total: 0 };
    if (
      this.props.SQRStandard.standard &&
      this.props.SQRScore &&
      this.props.SQRStandard.scores
    ) {
      for (const [period, periodScores] of Object.entries(
        this.props.SQRStandard.scores
      )) {
        res[period] = 0;
        for (const [metric, score] of Object.entries(periodScores)) {
          if (
            this.props.SQRScore[period] &&
            this.props.SQRStandard.standard[period] &&
            this.props.SQRScore[period][metric] <=
              this.props.SQRStandard.standard[period][metric]
          ) {
            res[period] += score;
            res.total += score;
          }
          if (!this.props.SQRScore[period]) {
            res[period] += score;
            res.total += score;
          }
        }
        res[period] = res[period].toFixed(2);
      }
      res.total = res.total.toFixed(2);
      this.setState({ scores: res });
    }
  };
  undoAction = async type => {
    if (type === "ngram") {
      let list = [...this.state.undoList];
      let data = list.pop();
      list = list.splice(-1, 1);
      let updateData = [];
      if (data.term) {
        updateData = [{ term: data.term, status: 0 }];
      } else {
        updateData = data;
      }
      let params = this.getNgramParams();
      await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(updateData),
        params
      );
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getNgram(this.state.businessId, params);
      await this.setState({
        NGramSummary: this.props.NGramSummary,
        undoList: list
      });
      await this.actionButtonValues("ngram");
    } else {
      let list = [...this.state.undoListSQR];
      let data = list.pop();
      list = list.splice(-1, 1);
      let updateData = [];
      if (data.term) {
        updateData = [{ term: data.term, status: 0 }];
      } else {
        updateData = data;
      }
      let params = this.getSqrParams();
      let response = await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(updateData),
        params
      );
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getSqr(this.state.businessId, params);
      await this.setState({
        SQRSummary: this.props.SQRSummary,
        undoListSQR: list
      });
      await this.actionButtonValues("sqr");
    }
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  changeIndex = async (e, type) => {
    if (e.value !== "") {
      if (type === "ngram") {
        let params = this.getNgramParams();
        params.q.orderKey = null;
        await this.props.getNgram(this.state.businessId, params);
        await this.setState({
          indexNgram: e,
          NGramSummary: this.props.NGramSummary
        });
        await this.actionButtonValues("ngram");
      } else {
        let params = this.getSqrParams();
        params.q.orderKey = null;
        await this.props.getSqr(this.state.businessId, params);
        await this.setState({ indexSQR: e, SQRSummary: this.props.SQRSummary });
        await this.actionButtonValues("sqr");
      }
      await this.tableHead(this.state.status, this.state.statusSQR);
    }
  };
  updateSQRTerm = async (type, status) => {
    if (type === "ngram") {
      let params = this.getNgramParams();
      let list = [...this.state.undoList];
      let response = await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(status),
        params
      );
      list.push(response);
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getNgram(this.state.businessId, params);
      await this.setState({
        NGramSummary: this.props.NGramSummary,
        undoList: list
      });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getSqrParams();
      let list = [...this.state.undoListSQR];
      let response = await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(status),
        params
      );
      list.push(response);
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getSqr(this.state.businessId, params);
      await this.setState({
        SQRSummary: this.props.SQRSummary,
        undoListSQR: list
      });
      await this.actionButtonValues("sqr");
    }
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  changeAd = async (e, ad) => {
    let params = this.getSqrParams();
    params.q.filters[ad] = e.value.toString();
    await this.props.getSqr(this.state.businessId, params);
    await this.actionButtonValues("sqr");
    this.setState({ SQRSummary: this.props.SQRSummary });
    if (ad === "googleAdsPresence") {
      await this.setState({ edgeSQR: e });
    } else {
      await this.setState({ microsoftSQR: e });
    }
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  tableHead = async (status, statusSQR) => {
    let ngramTotal = [];
    let sqrTotal = [];
    let impTotal = 0;
    let clicksTotal = 0;
    let ctrTotal = 0;
    let cpcTotal = 0;
    let converTotal = 0;
    let countTotal = 0;
    let valueTotal = 0;
    let cpaTotal = 0;
    let costTotal = 0;
    for (let i in this.props.NGramSummary) {
      impTotal = impTotal + this.props.NGramSummary[i].impressions;
      clicksTotal = clicksTotal + this.props.NGramSummary[i].clicks;
      ctrTotal = ctrTotal + this.props.NGramSummary[i].ctr;
      cpcTotal = cpcTotal + this.props.NGramSummary[i].cpc;
      converTotal = converTotal + this.props.NGramSummary[i].conversions;
      countTotal = countTotal + this.props.NGramSummary[i].count;
      valueTotal = valueTotal + this.props.NGramSummary[i].conversionValue;
      cpaTotal = cpaTotal + this.props.NGramSummary[i].cpa;
      costTotal = costTotal + this.props.NGramSummary[i].cost;
    }
    ngramTotal.push(impTotal);
    ngramTotal.push(clicksTotal);
    ngramTotal.push(cpcTotal);
    ngramTotal.push(ctrTotal);
    ngramTotal.push(costTotal);
    ngramTotal.push(converTotal);
    ngramTotal.push(cpaTotal);
    ngramTotal.push(valueTotal);
    ngramTotal.push(costTotal);
    let impTotalSQR = 0;
    let clicksTotalSQR = 0;
    let ctrTotalSQR = 0;
    let cpcTotalSQR = 0;
    let converTotalSQR = 0;
    let countTotalSQR = 0;
    let valueTotalSQR = 0;
    let cpaTotalSQR = 0;
    let costTotalSQR = 0;
    for (let i in this.props.SQRSummary) {
      impTotalSQR = impTotalSQR + this.props.SQRSummary[i].impressions;
      clicksTotalSQR = clicksTotalSQR + this.props.SQRSummary[i].clicks;
      ctrTotalSQR = ctrTotalSQR + this.props.SQRSummary[i].ctr;
      cpcTotalSQR = cpcTotalSQR + this.props.SQRSummary[i].cpc;
      converTotalSQR = converTotalSQR + this.props.SQRSummary[i].conversions;
      countTotalSQR = countTotalSQR + this.props.SQRSummary[i].count;
      valueTotalSQR = valueTotalSQR + this.props.SQRSummary[i].conversionValue;
      cpaTotalSQR = cpaTotalSQR + this.props.SQRSummary[i].cpa;
      costTotalSQR = costTotalSQR + this.props.SQRSummary[i].cost;
    }
    sqrTotal.push(impTotalSQR);
    sqrTotal.push(clicksTotalSQR);
    sqrTotal.push(cpcTotalSQR);
    sqrTotal.push(ctrTotalSQR);
    sqrTotal.push(costTotalSQR);
    sqrTotal.push(converTotalSQR);
    sqrTotal.push(cpaTotalSQR);
    sqrTotal.push(valueTotalSQR);
    sqrTotal.push(countTotalSQR);
    let ngramPercentage = [];
    let sqrPercentage = [];

    if (this.props.NGramSummary && this.props.NGramSummary[0]) {
      this.props.NGramSummary.map(data => {
        if (data.status === status) {
          ngramPercentage.push(parseInt((data.impressions * 100) / impTotal));
          ngramPercentage.push(parseInt((data.clicks * 100) / clicksTotal));
          ngramPercentage.push(parseInt((data.cpc / cpcTotal - 1) * 100));
          ngramPercentage.push(parseInt((data.ctr / ctrTotal - 1) * 100));
          ngramPercentage.push(parseInt((data.cost * 100) / costTotal));
          ngramPercentage.push(
            parseInt((data.conversions * 100) / converTotal)
          );
          ngramPercentage.push(parseInt((data.cpa / cpaTotal - 1) * 100));
          ngramPercentage.push(
            parseInt((data.conversionValue * 100) / valueTotal)
          );
          ngramPercentage.push(parseInt((data.count * 100) / countTotal));
        }
      });
    }
    if (this.props.SQRSummary && this.props.SQRSummary[0]) {
      this.props.SQRSummary.map(data => {
        if (data.status === statusSQR) {
          sqrPercentage.push(parseInt((data.impressions * 100) / impTotalSQR));
          sqrPercentage.push(parseInt((data.clicks * 100) / clicksTotalSQR));
          sqrPercentage.push(parseInt((data.cpc / cpcTotalSQR - 1) * 100));
          sqrPercentage.push(parseInt((data.ctr / ctrTotalSQR - 1) * 100));
          sqrPercentage.push(parseInt((data.cost * 100) / costTotalSQR));
          sqrPercentage.push(
            parseInt((data.conversions * 100) / converTotalSQR)
          );

          sqrPercentage.push(parseInt((data.cpa / cpaTotalSQR - 1) * 100));
          sqrPercentage.push(
            parseInt((data.conversionValue * 100) / valueTotalSQR)
          );
          sqrPercentage.push(parseInt((data.count * 100) / countTotalSQR));
        }
      });
    }
    await this.setState({
      dataSetNGram: this.props.NGramTotal,
      dataSetSQR: this.props.SQRTotal
    });
    await this.setState({
      totalNGram: ngramTotal,
      totalSQRSummary: sqrTotal
    });
    await this.setState({
      ngramPercentage: ngramPercentage,
      sqrPercentage: sqrPercentage
    });
  };
  actionButton = async (value, type) => {
    if (type === "ngram") {
      let params = this.getNgramParams();
      params.q.filters.status = value;
      await this.props.getNgram(this.state.businessId, params);
      this.setState({ status: value, NGramSummary: this.props.NGramSummary });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getSqrParams();
      params.q.filters.status = value;
      await this.props.getSqr(this.state.businessId, params);
      this.setState({ statusSQR: value, SQRSummary: this.props.SQRSummary });
      await this.actionButtonValues("sqr");
    }
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  exportCSV = async type => {
    let params = {};
    if (type === "ngram") {
      params = this.getNgramParams();
    } else {
      params = this.getSqrParams();
    }
    const blob = await this.props.getSqrReport(
      this.state.businessId,
      type,
      params.q,
      this.state.period.value
    );
    try {
      const url = window.URL.createObjectURL(blob.blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `terms_${type}.xlsx`);
      document.body.appendChild(link);
      link.click();
    } catch (e) {}
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  changePeriod = async e => {
    let params = this.getNgramParams();
    params.q.dateRange = e.value;
    let paramsSQR = this.getSqrParams();
    paramsSQR.q.dateRange = e.value;
    await this.props.getSqr(this.state.businessId, paramsSQR);
    await this.props.getNgram(this.state.businessId, params);
    await this.setState({
      period: {
        key: e.key,
        value: e.value,
        NGramSummary: this.props.NGramSummary,
        SQRSummary: this.props.SQRSummary
      }
    });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
    await this.actionButtonValues("sqr");
  };
  allKeywords = async type => {
    if (type === "ngram") {
      if (this.state.allKeywords === false) {
        await this.setState({ allKeywords: true, status: "" });
      } else {
        await this.setState({ allKeywords: false, status: 0 });
      }
      let params = this.getNgramParams();
      await this.props.getNgram(this.state.businessId, params);
      this.setState({ NGramSummary: this.props.NGramSummary });
      await this.actionButtonValues("ngram");
    } else {
      if (this.state.allKeywordsSQR === false) {
        await this.setState({ allKeywordsSQR: true, statusSQR: "" });
      } else {
        await this.setState({ allKeywordsSQR: false, statusSQR: 0 });
      }
      let params = this.getSqrParams();
      await this.props.getSqr(this.state.businessId, params);
      this.setState({ SQRSummary: this.props.SQRSummary });
      await this.actionButtonValues("sqr");
    }
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  toggleSwitch = async e => {
    let service = [...this.state.navServiceType];
    if (e.target.value === "edge") {
      if (e.target.checked) {
        service.push("ADWORDS");
      } else {
        service = service.filter(function (e) {
          return e !== "ADWORDS";
        });
      }
    }
    if (e.target.value === "microsoft") {
      if (e.target.checked) {
        service.push("BINGADS");
      } else {
        service = service.filter(function (e) {
          return e !== "BINGADS";
        });
      }
    }
    await this.setState({ navServiceType: service });
    let params = this.getNgramParams();
    let paramsSQR = this.getSqrParams();
    await this.props.getNgram(this.state.businessId, params);
    await this.props.getSqr(this.state.businessId, paramsSQR);
    this.setState({
      NGramSummary: this.props.NGramSummary,
      SQRSummary: this.props.SQRSummary
    });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
    await this.actionButtonValues("sqr");
  };
  searchNgram = async (e, term) => {
    if (e) {
      await this.setState({ searchNgram: e.target.value });
    } else {
      await this.setState({ searchNgram: term });
    }
    let params = this.getNgramParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
  };
  searchSQR = async (e, term) => {
    if (e) {
      await this.setState({ searchSQR: e.target.value });
    } else {
      await this.setState({ searchSQR: term });
    }
    let params = this.getSqrParams();
    await this.props.getSqr(this.state.businessId, params);
    this.setState({ SQRSummary: this.props.SQRSummary });
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  resetNgram = async () => {
    await this.setState({
      dateRange: "ALL_TIME",
      orderKey: "impressions",
      order: "descend",
      status: 0,
      period: { key: 0, value: "ALL_TIME" },
      allKeywords: false,
      searchNgram: "",
      count1: false,
      count2: false,
      count3: false,
      wordCounts: [],
      impOp: { value: "gt", label: ">" },
      clicksOp: { value: "gt", label: ">" },
      cpcOp: { value: "gt", label: ">" },
      ctrOp: { value: "gt", label: ">" },
      cpaOp: { value: "gt", label: ">" },
      costOp: { value: "gt", label: ">" },
      conversionsOp: { value: "gt", label: ">" },
      valueOp: { value: "gt", label: ">" },
      impInp: "",
      clicksInp: "",
      cpcInp: "",
      ctrInp: "",
      cpaInp: "",
      costInp: "",
      conversionsInp: "",
      valueInp: "",
      indexNgram: { value: "", label: ComonIcons.dashed },
      undoList: []
    });
    let params = this.getSqrParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
  };
  resetSQR = async () => {
    await this.setState({
      dateRange: "ALL_TIME",
      orderKeySQR: "impressions",
      orderSQR: "descend",
      filtersSQR: "",
      statusSQR: 0,
      period: { key: 0, value: "ALL_TIME" },
      allKeywordsSQR: false,
      searchSQR: "",
      impSQROp: { value: "gt", label: ">" },
      clicksSQROp: { value: "gt", label: ">" },
      cpcSQROp: { value: "gt", label: ">" },
      ctrSQROp: { value: "gt", label: ">" },
      cpaSQROp: { value: "gt", label: ">" },
      costSQROp: { value: "gt", label: ">" },
      conversionsSQROp: { value: "gt", label: ">" },
      valueSQROp: { value: "gt", label: ">" },
      impSQRInp: "",
      clicksSQRInp: "",
      cpcSQRInp: "",
      ctrSQRInp: "",
      cpaSQRInp: "",
      costSQRInp: "",
      conversionsSQRInp: "",
      valueSQRInp: "",
      edgeSQR: { value: "", label: ComonIcons.dashed },
      microsoftSQR: { value: "", label: ComonIcons.dashed },
      indexSQR: { value: "", label: ComonIcons.dashed },
      undoListSQR: [],
      googleAd: "",
      microsoft: ""
    });
    let params = this.getSqrParams();
    await this.props.getSqr(this.state.businessId, params);
    this.setState({ SQRSummary: this.props.SQRSummary });
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  changeCount1 = async e => {
    if (!e.target.checked) {
      await this.setState({ count1: false });
      let wordCounts = [...this.state.wordCounts];
      wordCounts = wordCounts.filter(function (e) {
        return e !== 1;
      });
      await this.setState({ wordCounts: wordCounts });
    } else {
      await this.setState({ count1: true });
      let wordCounts = [...this.state.wordCounts];

      wordCounts.push(1);
      await this.setState({ wordCounts: wordCounts });
    }

    let params = this.getNgramParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
  };
  changeCount2 = async e => {
    if (!e.target.checked) {
      await this.setState({ count2: false });
      let wordCounts = [...this.state.wordCounts];
      wordCounts = wordCounts.filter(function (e) {
        return e !== 2;
      });
      await this.setState({ wordCounts: wordCounts });
    } else {
      await this.setState({ count2: true });
      let wordCounts = [...this.state.wordCounts];

      wordCounts.push(2);
      await this.setState({ wordCounts: wordCounts });
    }

    let params = this.getNgramParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
  };
  changeCount3 = async e => {
    if (!e.target.checked) {
      await this.setState({ count3: false });
      let wordCounts = [...this.state.wordCounts];
      wordCounts = wordCounts.filter(function (e) {
        return e !== 3;
      });
      await this.setState({ wordCounts: wordCounts });
    } else {
      await this.setState({ count3: true });
      let wordCounts = [...this.state.wordCounts];
      wordCounts.push(3);
      await this.setState({ wordCounts: wordCounts });
      await this.tableHead(this.state.status, this.state.statusSQR);
    }

    let params = this.getNgramParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("ngram");
  };
  changeOrder = async (orderKey, order) => {
    let params = this.getNgramParams();
    params.q.orderKey = orderKey;
    params.q.order = order;
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.setState({ order: order, orderKey: orderKey });
    await this.actionButtonValues("ngram");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  changeOrderSQR = async (orderKey, order) => {
    let params = this.getSqrParams();
    params.q.orderKey = orderKey;
    params.q.order = order;
    await this.props.getSqr(this.state.businessId, params);
    this.setState({
      orderKeySQR: orderKey,
      SQRSummary: this.props.SQRSummary,
      orderSQR: order
    });
    await this.tableHead(this.state.status, this.state.statusSQR);
    await this.actionButtonValues("sqr");
  };
  changeValue = async (e, id, lbl, type, ip, op) => {
    ip === "ip"
      ? await this.setState({
          [id]: e
        })
      : await this.setState({
          [id]: { value: e.value, label: e.label }
        });

    if (type === "ngram") {
      let params = this.getNgramParams();
      await this.props.getNgram(this.state.businessId, params);
      this.setState({ NGramSummary: this.props.NGramSummary });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getNgramParams();
      params.q.filters[lbl] = [
        ip === "op" ? e.value : op,
        ip === "ip" ? e : op
      ];
      await this.props.getSqr(this.state.businessId, params);
      this.setState({ SQRSummary: this.props.SQRSummary });
    }
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  negativeKeyword = async value => {
    if (value === "include") {
      const { blob } = await this.props.handleNegativeKeywords(
        this.state.businessId,
        null,
        { method: "POST" },
        { includeDisabled: 1 }
      );
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "negative_keywords.xlsx");
      document.body.appendChild(link);
      link.click();
    } else {
      const { blob } = await this.props.handleNegativeKeywords(
        this.state.businessId,
        null,
        { method: "POST" },
        {}
      );
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "negative_keywords.xlsx");
      document.body.appendChild(link);
      link.click();
    }
  };
  refresh = async value => {
    ReactTooltip.hide();
    await this.setState({ refresh: true });
    if (value === "keyword") {
      let request = {
        businessId: this.state.businessId,
        keywordsOnly: true,
        type: "sqr"
      };
      await this.props.handleSyncs("", request);

      await this.setState({
        syncTime: this.props.syncData.refreshDate,
        refresh: false
      });
    } else {
      let request = {
        businessId: this.state.businessId,
        type: "sqr"
      };
      let response = await this.props.handleSyncs("", request);
      await this.setState({
        syncTime: this.props.syncData.refreshDate,
        refresh: false
      });
    }
    await this.props.getSqrScoreMetricPercents(this.state.businessId);
    await this.scoreCalculation();
    let params = this.getNgramParams();
    await this.props.getNgram(this.state.businessId, params);
    this.setState({ NGramSummary: this.props.NGramSummary });
    await this.actionButtonValues("ngram");
    let paramsSQR = this.getSqrParams();
    await this.props.getSqr(this.state.businessId, paramsSQR);
    this.setState({ SQRSummary: this.props.SQRSummary });
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  updateSQR = async (status, type, term) => {
    let data = [{ term: term, status: status }];

    if (type === "ngram") {
      let params = this.getNgramParams();
      let list = [...this.state.undoList];
      list.push({ term: term, status: status });
      await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(data),
        params
      );
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getNgram(this.state.businessId, params);
      await this.setState({
        NGramSummary: this.props.NGramSummary,
        undoList: list
      });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getSqrParams();
      let list = [...this.state.undoListSQR];
      list.push({ term: term, status: status });
      await this.props.updateSQR(
        this.state.businessId,
        type,
        JSON.stringify(data),
        params
      );
      await this.props.getSqrScoreMetricPercents(this.state.businessId);
      await this.scoreCalculation();
      await this.props.getSqr(this.state.businessId, params);
      await this.setState({
        SQRSummary: this.props.SQRSummary,
        undoListSQR: list
      });
    }
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  searchQuery = value => {
    window.open(`https://www.google.com/search?q=${value}`, "_blank");
  };
  searchSite = value => {
    let site = JSON.parse(localStorage.getItem("oneBusiness")).site_url;

    window.open(
      `https://www.google.com/search?q=site:${site} ${value}`,
      "_blank"
    );
  };
  pagination = async (type, page) => {
    if (type === "ngram") {
      let params = this.getNgramParams();
      params.q.page = page;
      await this.props.getNgram(this.state.businessId, params);
      await this.setState({ nCurrentPage: page });
      this.setState({ NGramSummary: this.props.NGramSummary });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getSqrParams();
      params.q.page = page;
      await this.props.getSqr(this.state.businessId, params);
      await this.setState({
        sCurrentPage: page,
        SQRSummary: this.props.SQRSummary
      });
    }
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  backNext = async (type, action) => {
    let params = {};
    params.q = {};

    params.q.dateRange = this.state.period.value;

    if (type === "ngram") {
      let params = this.getNgramParams();
      if (action === "m" && this.state.nCurrentPage > 1) {
        params.q.page = this.state.nCurrentPage - 1;
      } else if (
        action === "p" &&
        this.state.nCurrentPage < this.props.ngramPagination.last_page
      ) {
        params.q.page = this.state.nCurrentPage + 1;
      }
      await this.props.getNgram(this.state.businessId, params);
      await this.setState({ nCurrentPage: params.q.page });
      this.setState({ NGramSummary: this.props.NGramSummary });
      await this.actionButtonValues("ngram");
    } else {
      let params = this.getSqrParams();
      if (action === "m" && this.state.sCurrentPage > 1) {
        params.q.page = this.state.sCurrentPage - 1;
      } else if (
        action === "p" &&
        this.state.sCurrentPage < this.props.sqrPagination.last_page
      ) {
        params.q.page = this.state.sCurrentPage + 1;
      }
      await this.props.getSqr(this.state.businessId, params);
      await this.setState({
        sCurrentPage: params.q.page,
        SQRSummary: this.props.SQRSummary
      });
    }
    await this.actionButtonValues("sqr");
    await this.tableHead(this.state.status, this.state.statusSQR);
  };
  render() {
    const bsname = JSON.parse(localStorage.getItem("oneBusiness")).name;
    let ngSetValue = [
      this.state.dataSetNGram.impressions,
      this.state.dataSetNGram.clicks,
      this.state.dataSetNGram.cpc,
      this.state.dataSetNGram.ctr,
      this.state.dataSetNGram.cost,
      this.state.dataSetNGram.conversions,
      this.state.dataSetNGram.cpa,
      this.state.dataSetNGram.conversionValue,
      this.state.dataSetNGram.count
    ];
    let sqrSetValue = [
      this.state.dataSetSQR.impressions,
      this.state.dataSetSQR.clicks,
      this.state.dataSetSQR.cpc,
      this.state.dataSetSQR.ctr,
      this.state.dataSetSQR.cost,
      this.state.dataSetSQR.conversions,
      this.state.dataSetSQR.cpa,
      this.state.dataSetSQR.conversionValue,
      this.state.dataSetSQR.count
    ];
    let sqrTotalValue = [
      this.state.dataSetSQR.impressions,
      this.state.dataSetSQR.clicks,
      this.state.dataSetSQR.cpc,
      this.state.dataSetSQR.ctr,
      this.state.dataSetSQR.cost,
      this.state.dataSetSQR.conversions,
      this.state.dataSetSQR.cpa,
      this.state.dataSetSQR.conversionValue,
      this.state.dataSetSQR.count
    ];
    let ngTotalValue = [
      this.state.dataSetNGram.impressions,
      this.state.dataSetNGram.clicks,
      this.state.dataSetNGram.cpc,
      this.state.dataSetNGram.ctr,
      this.state.dataSetNGram.cost,
      this.state.dataSetNGram.conversions,
      this.state.dataSetNGram.cpa,
      this.state.dataSetNGram.conversionValue,
      this.state.dataSetNGram.count
    ];
    return (
      <div className="select-arrow-blue">
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>sqr - {bsname} - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <SummaryTable
          sqrSummary={this.state.SQRSummary}
          sqrStandard={this.props.SQRStandard}
          setBusinessStandard={this.props.setBusinessStandard}
          businessId={this.state.businessId}
          getSqrStandard={this.props.getSqrStandard}
          scores={this.state.scores}
          campaigns={this.state.campaigns}
          mapOptions={this.mapOptions}
        />
        <Navbar
          campaigns={this.state.campaigns}
          nav={this.state.nav}
          period={this.state.period}
          syncTime={this.state.syncTime}
          changePeriod={this.changePeriod}
          toggleSwitch={this.toggleSwitch}
          refresh={this.refresh}
          negativeKeyword={this.negativeKeyword}
          loading={this.state.refresh}
        />
        <Card className="mb-3 ngram-table">
          <CardBody>
            <div className="title table-main-title">
              <div className="text-header">
                <h3 className="h2 mb-0 ib-tx-fifth f-bold">Ngram Analytics</h3>
              </div>
              <ul className="btn-blocks">
                <div class="btn-group" role="group" aria-label="Basic example">
                  <ActionButton
                    buttonClass={
                      this.state.status === 0 || this.state.status === ""
                        ? "btn btn-table-sort active"
                        : "btn btn-table-sort"
                    }
                    buttonIcon={ComonIcons.Data}
                    buttonName="Data"
                    buttonValue={
                      this.state.ngramButtonValues[0]
                        ? numEn(this.state.ngramButtonValues[0])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(0, "ngram");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.status === 1
                        ? "btn btn-table-sort plus active"
                        : "btn btn-table-sort plus"
                    }
                    buttonIcon={ComonIcons.Plus}
                    buttonName="Added"
                    buttonValue={
                      this.state.ngramButtonValues[1]
                        ? numEn(this.state.ngramButtonValues[1])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(1, "ngram");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.status === 2
                        ? "btn btn-table-sort minus active"
                        : "btn btn-table-sort minus"
                    }
                    buttonIcon={ComonIcons.Minus}
                    buttonName="Excluded"
                    buttonValue={
                      this.state.ngramButtonValues[2]
                        ? numEn(this.state.ngramButtonValues[2])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(2, "ngram");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.status === 3
                        ? "btn btn-table-sort arrow active"
                        : "btn btn-table-sort arrow"
                    }
                    buttonIcon={ComonIcons.RightArrow}
                    buttonName="Follow up"
                    buttonValue={
                      this.state.ngramButtonValues[3]
                        ? numEn(this.state.ngramButtonValues[3])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(3, "ngram");
                    }}
                  />

                  <ActionButton
                    buttonClass={"btn btn-table-sort brand"}
                    buttonIcon={ComonIcons.table_brand}
                    buttonName="Brand"
                    buttonValue="0"
                  />
                  <ActionButton
                    buttonClass={
                      this.state.status === 4
                        ? "btn btn-table-sort star active"
                        : "btn btn-table-sort star"
                    }
                    buttonIcon={ComonIcons.Star}
                    buttonName="Competition"
                    buttonValue={
                      this.state.ngramButtonValues[4]
                        ? numEn(this.state.ngramButtonValues[4])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(4, "ngram");
                    }}
                  />
                </div>
              </ul>
            </div>
            <div className="custom-grid">
              <div className="custom-app-table sqr-custom-app-table mt-2 horizontal-responsive-table text-td-black">
                <Table responsive>
                  <thead>
                    <SqrHead
                      accountValues={this.state.totalNGram}
                      dataSetValue={ngSetValue}
                      dataSetPercentValue={[this.state.ngramPercentage]}
                      exportCsv={() => this.exportCSV("ngram")}
                      allKeyWords={this.state.allKeywords}
                      onChangeAllKeywords={() => {
                        this.allKeywords("ngram");
                      }}
                      totalValue={ngTotalValue}
                      resetCondition={
                        this.state.searchNgram.length > 0 ||
                        this.state.impInp.length > 0 ||
                        this.state.clicksInp.length > 0 ||
                        this.state.conversionsInp.length > 0 ||
                        this.state.cpcInp.length > 0 ||
                        this.state.ctrInp.length > 0 ||
                        this.state.cpaInp.length > 0 ||
                        this.state.costInp.length > 0 ||
                        this.state.valueInp.length > 0 ||
                        this.state.indexNgram.length > 0 ||
                        this.state.wordCounts.length > 0 ||
                        this.state.allKeywords === true
                      }
                      resetClicked={() => {
                        this.resetNgram();
                      }}
                      onChangeSearch={e => {
                        this.searchNgram(e, "");
                      }}
                      searchValue={this.state.searchNgram}
                    />

                    <tr className="main-title ">
                      <th className="chk-col" colSpan="5">
                        <div className="d-flex align-items-center">
                          {this.state.status === 0 ? (
                            <div className="d-inline-flex">
                              {this.state.undoList.length > 0 ? (
                                <button
                                  className="btn btn-tb-export undo transparent"
                                  type="btn"
                                  onClick={() => {
                                    this.undoAction("ngram");
                                  }}
                                >
                                  {ComonIcons.Refresh}{" "}
                                  <span className="is-make-svg">Undo</span>
                                </button>
                              ) : (
                                <button
                                  className="btn btn-tb-export gray-bg"
                                  type="btn"
                                  disabled
                                >
                                  {ComonIcons.Refresh}{" "}
                                  <span className="is-make-svg">Undo</span>
                                </button>
                              )}
                            </div>
                          ) : null}
                        </div>
                      </th>
                      <SecondaryHead
                        className={
                          this.state.orderKey === "impressions"
                            ? "Imp-cl ir-cl ir-right active"
                            : "Imp-cl ir-cl ir-right"
                        }
                        headName="Imp"
                        orderKey={this.state.orderKey}
                        orderKeyValue="impressions"
                        order={this.state.order}
                        onMouseEnter={() =>
                          this.setState({ orderKey: "impressions" })
                        }
                        ascendOrder={() => {
                          this.changeOrder("impressions", "ascend");
                        }}
                        descendOrder={() => {
                          this.changeOrder("impressions", "descend");
                        }}
                      />

                      <th
                        className={
                          this.state.orderKey === "clicks"
                            ? "click-cl ir-cl ir-right active"
                            : "click-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKey: "clicks" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "clicks" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("clicks", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("clicks", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Clicks
                      </th>
                      <th className="click-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "cpc"
                            ? "cpc-cl ir-cl ir-right active"
                            : "cpc-cl ir-cl ir-right"
                        }
                        onMouseEnter={() => this.setState({ orderKey: "cpc" })}
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "cpc" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("cpc", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("cpc", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CPC
                      </th>
                      <th className="cpc-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "ctr"
                            ? "ctr-cl ir-cl ir-right active"
                            : "ctr-cl ir-cl ir-right"
                        }
                        onMouseEnter={() => this.setState({ orderKey: "ctr" })}
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "ctr" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("ctr", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("ctr", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CTR
                      </th>
                      <th className="ctr-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "cost"
                            ? "cost-cl ir-cl ir-right active"
                            : "cost-cl ir-cl ir-right"
                        }
                        onMouseEnter={() => this.setState({ orderKey: "cost" })}
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "cost" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("cost", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("cost", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Cost
                      </th>
                      <th className="cost-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "conversions"
                            ? "conv-cl ir-cl ir-right active"
                            : "conv-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKey: "conversions" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "conversions" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("conversions", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("conversions", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Conv.
                      </th>
                      <th className="conv-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "cpa"
                            ? "cpa-cl ir-cl ir-right active"
                            : "cpa-cl ir-cl ir-right"
                        }
                        onMouseEnter={() => this.setState({ orderKey: "cpa" })}
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "cpa" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder("cpa", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder("cpa", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CPA
                      </th>
                      <th className="cpa-cl percent"></th>
                      <th
                        className={
                          this.state.orderKey === "conversion_value"
                            ? "value-cl ir-cl ir-right active"
                            : "value-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKey: "conversion_value" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKey === "conversion_value" ? (
                            this.state.order === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrder(
                                    "conversion_value",
                                    "ascend"
                                  );
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrder(
                                    "conversion_value",
                                    "descend"
                                  );
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Value
                      </th>
                      {this.state.status === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}

                      {this.state.status !== 0 ? (
                        <th
                          className="count-cl ir-cl ir-right text-left date-padding"
                          colSpan="3"
                          onMouseEnter={() =>
                            this.setState({ orderKey: "modified" })
                          }
                        >
                          <span className="sorting-arrow fade-in-custom">
                            {this.state.orderKey === "modified" ? (
                              this.state.order === "descend" ? (
                                <ArrowDown
                                  onClick={() => {
                                    this.changeOrder("modified", "ascend");
                                  }}
                                />
                              ) : (
                                <ArrowUp
                                  onClick={() => {
                                    this.changeOrder("modified", "descend");
                                  }}
                                />
                              )
                            ) : null}
                          </span>
                          Date Added
                        </th>
                      ) : null}

                      {this.state.status === 0 ? (
                        <th className="count-cl ir-cl ir-right" colSpan="1">
                          Index
                        </th>
                      ) : null}
                      {this.state.status === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}
                    </tr>

                    <tr className="main-title tbody-border-bottom bottom-black">
                      <th className="chk-col" colSpan="5">
                        <div className="d-flex align-items-center">
                          {this.state.status === 0 ||
                          this.state.status === "" ? (
                            <div className="d-inline-flex align-items-center table-icons-fn">
                              <div
                                className="d-inline-flex plus tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("ngram", 1);
                                }}
                              >
                                {ComonIcons.Plus}
                              </div>
                              <div
                                className="d-inline-flex minus tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("ngram", 2);
                                }}
                              >
                                {ComonIcons.Minus}
                              </div>
                              <div
                                className="d-inline-flex right-arrow tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("ngram", 3);
                                }}
                              >
                                {ComonIcons.RightArrow}
                              </div>

                              <div className="d-inline-flex brand tb-ic">
                                {ComonIcons.brandbucket}
                              </div>
                              <div
                                className="d-inline-flex star tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("ngram", 4);
                                }}
                              >
                                {ComonIcons.Star}
                              </div>
                            </div>
                          ) : null}

                          <div className="counter-block">
                            <div className="d-inline-flex block-1">
                              <h5 className="dr-tx-lack ib-tx-black mb-0 ">
                                Term
                              </h5>
                            </div>
                            <div className="d-inline-flex word-counter block-2">
                              <div className="d-inline-flex show-data align-items-center">
                                <h5 className="dr-tx-lack mb-0 word-counter-title text-black">
                                  Word Count
                                </h5>
                                <div className="check-box-contain">
                                  <Checkbox
                                    color="primary"
                                    icon={
                                      <Check className="vx-icon" size={16} />
                                    }
                                    label="1"
                                    checked={this.state.count1}
                                    className=""
                                    onChange={e => {
                                      this.changeCount1(e);
                                    }}
                                  />
                                  <Checkbox
                                    color="primary"
                                    icon={
                                      <Check className="vx-icon" size={16} />
                                    }
                                    label="2"
                                    checked={this.state.count2}
                                    className=""
                                    onChange={e => {
                                      this.changeCount2(e);
                                    }}
                                  />
                                  <Checkbox
                                    color="primary"
                                    icon={
                                      <Check className="vx-icon" size={16} />
                                    }
                                    label="3"
                                    checked={this.state.count3}
                                    className=""
                                    onChange={e => {
                                      this.changeCount3(e);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.impOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "impOp",
                                "impressions",
                                "ngram",
                                "op",
                                this.state.impInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            className="text-black"
                            placeholder=""
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "impInp",
                                "impressions",
                                "ngram",
                                "ip",

                                this.state.impOp.value
                              );
                            }}
                            value={this.state.impInp}
                          />
                        </div>
                      </th>
                      <th className="Imp-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.clicksOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "clicksOp",
                                "clicks",
                                "ngram",
                                "op",
                                this.state.clicksInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            className="text-black"
                            placeholder=""
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "clicksInp",
                                "clicks",
                                "ngram",
                                "ip",

                                this.state.clicksOp.value
                              );
                            }}
                            value={this.state.clicksInp}
                          />
                        </div>
                      </th>
                      <th className="click-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.cpcOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "cpcOp",
                                "cpc",
                                "ngram",
                                "op",
                                this.state.cpcInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            className="text-black"
                            placeholder=""
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "cpcInp",
                                "cpc",
                                "ngram",
                                "ip",
                                this.state.cpcOp.value
                              );
                            }}
                            value={this.state.cpcInp}
                          />
                        </div>
                      </th>
                      <th className="cpc-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.ctrOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "ctrOp",
                                "ctr",
                                "ngram",
                                "op",
                                this.state.ctrInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            className="text-black"
                            placeholder=""
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "ctrInp",
                                "ctr",
                                "ngram",
                                "ip",

                                this.state.ctrOp.value
                              );
                            }}
                            value={this.state.ctrInp}
                          />
                        </div>
                      </th>
                      <th className="ctr-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.costOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "costOp",
                                "cost",
                                "ngram",
                                "op",
                                this.state.costInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            className="text-black"
                            id="counter"
                            placeholder=""
                            value={this.state.costInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "costInp",
                                "cost",
                                "ngram",
                                "ip",
                                this.state.costOp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="cost-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.conversionsOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "conversionsOp",
                                "conversions",
                                "ngram",
                                "op",
                                this.state.conversionsInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            className="text-black"
                            id="counter"
                            placeholder=""
                            value={this.state.conversionsInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "conversionsInp",
                                "conversions",
                                "ngram",
                                "ip",
                                this.state.conversionsOp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="conv-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.cpaOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "cpaOp",
                                "cpa",
                                "ngram",
                                "op",
                                this.state.cpaInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            className="text-black"
                            placeholder=""
                            value={this.state.cpaInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "cpaInp",
                                "cpa",
                                "ngram",
                                "ip",
                                this.state.cpaOp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="cpa-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.valueOp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "valueOp",
                                "conversionValue",
                                "ngram",
                                "op",
                                this.state.valueInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            className="text-black"
                            value={this.state.valueInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "valueInp",
                                "conversionValue",
                                "ngram",
                                "ip",
                                this.state.valueOp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      {this.state.status === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}
                      {this.state.status !== 0 ? (
                        <th
                          className="count-cl ir-cl ir-right text-left date-padding"
                          colSpan="3"
                        >
                          <div
                            className="refresh-blk pl-0"
                            onClick={() => this.updateSQRTerm("ngram", 0)}
                          >
                            {ComonIcons.Refresh_2}
                          </div>
                        </th>
                      ) : null}

                      {this.state.status === 0 ? (
                        <th className="Imp-cl ir-cl ir-right select-drp-th index-ctr-drp">
                          {" "}
                          <div className="custom-arrow-hide table-input-with-drp">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              value={this.state.indexNgram}
                              name="color"
                              options={SELECT_OPTIONS_INDEX}
                              onChange={e => {
                                this.changeIndex(e, "ngram");
                              }}
                              isSearchable={false}
                            />
                          </div>
                        </th>
                      ) : null}
                      {this.state.statusSQR === 0 ? (
                        <th className="count-cl percent"></th>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody>
                    {this.props.ngramData && this.props.ngramData.length ? (
                      this.props.ngramData.map(ngram => {
                        return (
                          <tr className="tbody-border-bottom" key={ngram.term}>
                            <td className="chk-col" colSpan="5">
                              <div className="d-flex align-items-center">
                                <div className="d-inline-flex align-items-center table-icons-fn">
                                  <div
                                    className={
                                      ngram.status === 1
                                        ? "d-inline-flex plus tb-ic active text-black"
                                        : "d-inline-flex plus tb-ic text-black"
                                    }
                                    onClick={() => {
                                      this.updateSQR(1, "ngram", ngram.term);
                                    }}
                                  >
                                    {ComonIcons.Plus}
                                  </div>
                                  <div
                                    className={
                                      ngram.status === 2
                                        ? "d-inline-flex minus tb-ic active"
                                        : "d-inline-flex minus tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(2, "ngram", ngram.term);
                                    }}
                                  >
                                    {ComonIcons.Minus}
                                  </div>
                                  <div
                                    className={
                                      ngram.status === 3
                                        ? "d-inline-flex right-arrow tb-ic active"
                                        : "d-inline-flex right-arrow tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(3, "ngram", ngram.term);
                                    }}
                                  >
                                    {ComonIcons.RightArrow}
                                  </div>

                                  <div className="d-inline-flex brand tb-ic">
                                    {ComonIcons.brandbucket}
                                  </div>

                                  <div
                                    className={
                                      ngram.status === 4
                                        ? "d-inline-flex star tb-ic active"
                                        : "d-inline-flex star tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(4, "ngram", ngram.term);
                                    }}
                                  >
                                    {ComonIcons.Star}
                                  </div>
                                </div>

                                <div className="counter-block">
                                  <div className="d-inline-flex ">
                                    <h5
                                      className="ib-tx-primary mb-0"
                                      onClick={() =>
                                        this.searchNgram(null, ngram.term)
                                      }
                                    >
                                      {ngram.term}
                                    </h5>
                                    <div className="search-td-tab">
                                      {" "}
                                      <ul>
                                        <li>
                                          <div
                                            className="c-pointer"
                                            onClick={() =>
                                              this.searchQuery(ngram.term)
                                            }
                                          >
                                            {ComonIcons.Search}
                                          </div>
                                        </li>
                                        <li>
                                          <div
                                            className="c-pointer"
                                            onClick={() =>
                                              this.searchSite(ngram.term)
                                            }
                                          >
                                            {ComonIcons.search_lt}
                                          </div>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className="Imp-cl ir-cl ir-right">
                              {numEn(ngram.impressions)}
                            </td>
                            <td className="Imp-cl percent"></td>
                            <td className="click-cl ir-cl ir-right">
                              {numEn(ngram.clicks)}
                            </td>
                            <td className="click-cl percent"></td>
                            <td className="cpc-cl ir-cl ir-right">
                              {numPrice(ngram.cpc)}
                            </td>
                            <td className="cpc-cl percent"></td>
                            <td className="ctr-cl ir-cl ir-right">
                              {ngram.ctr.toFixed(2)}%
                            </td>
                            <td className="ctr-cl percent"></td>
                            <td className="cost-cl ir-cl ir-right">
                              {numPrice(ngram.cost)}
                            </td>
                            <td className="cost-cl percent"></td>
                            <td className="conv-cl ir-cl ir-right">
                              {numEn(ngram.conversions)}
                            </td>
                            <td className="conv-cl percent"></td>
                            <td className="cpa-cl ir-cl ir-right">
                              {numPrice(ngram.cpa)}
                            </td>
                            <td className="cpa-cl percent"></td>
                            <td className="value-cl ir-cl ir-right ">
                              {signNum(ngram.conversion_value)}
                            </td>
                            {this.state.status === 0 ? (
                              <td className="value-cl percent"></td>
                            ) : null}
                            {this.state.status !== 0 ? (
                              <td
                                className="count-cl ir-cl ir-right data-clm date-padding"
                                colSpan="3"
                              >
                                <div className="added-data-clm">
                                  <div
                                    className="user-blk"
                                    data-tip={
                                      this.state.status !== 0
                                        ? this.getUser(ngram.modified_by)[1]
                                        : ""
                                    }
                                  >
                                    {this.getUser(ngram.modified_by)[0]
                                      .length === 1 ||
                                    this.getUser(ngram.modified_by)[0]
                                      .length === 2 ? (
                                      <div className="chat-avatar">
                                        <div className="avatar m-0">
                                          <div className="avatar-with-text">
                                            {this.getUser(ngram.modified_by)[0]}
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      <img
                                        src={this.getUser(ngram.modified_by)[0]}
                                        className="img-fluid"
                                        alt="user-img"
                                      />
                                    )}
                                  </div>
                                  <ReactTooltip />
                                  <div
                                    className="user-date-blk"
                                    data-tip={moment(ngram.modified).format(
                                      "DD/MM/YYYY"
                                    )}
                                  >
                                    <h5 className="mb-0 ib-tx-fifth">
                                      {moment(ngram.modified).format(
                                        "DD/MM/YYYY"
                                      )}
                                    </h5>
                                  </div>
                                  <ReactTooltip />
                                  <div
                                    className="refresh-blk"
                                    onClick={() =>
                                      this.updateSQR(0, "ngram", ngram.term)
                                    }
                                  >
                                    {ComonIcons.Refresh_2}
                                  </div>
                                </div>
                              </td>
                            ) : null}

                            {this.state.status === 0 ? (
                              <td
                                className="count-cl ir-cl ir-right"
                                colSpan="1"
                              ></td>
                            ) : null}
                            {this.state.status === 0 ? (
                              <td className="count-cl percent"></td>
                            ) : null}
                          </tr>
                        );
                      })
                    ) : (
                      <tr className="no-data-available">
                        <td
                          colSpan="23"
                          style={{ padding: "60px", textAlign: "center" }}
                        >
                          {this.state.ngramDataError}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
                {this.props.sqrPagination &&
                this.props.ngramPagination &&
                this.props.ngramData.length ? (
                  <SQRPagination
                    type="ngram"
                    nCurrentPage={this.state.nCurrentPage}
                    sCurrentPage={this.state.sCurrentPage}
                    ngramCount={this.props.ngramPagination.count}
                    sqrCount={this.props.sqrPagination.count}
                    pagination={this.pagination}
                    backNext={this.backNext}
                  />
                ) : null}
              </div>
            </div>
          </CardBody>
        </Card>
        {/* ... */}
        <Card className="mb-0">
          <CardBody>
            <div className="title table-main-title">
              <div className="text-header">
                <h3 className="h2 mb-0  ib-tx-fifth f-bold">
                  Search Term Analysis
                </h3>
              </div>
              <ul className="btn-blocks">
                <div class="btn-group" role="group" aria-label="Basic example">
                  <ActionButton
                    buttonClass={
                      this.state.statusSQR === 0 || this.state.statusSQR === ""
                        ? "btn btn-table-sort active"
                        : "btn btn-table-sort"
                    }
                    buttonIcon={ComonIcons.Data}
                    buttonName="Data"
                    buttonValue={
                      this.state.sqrButtonValues[0]
                        ? numEn(this.state.sqrButtonValues[0])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(0, "sqr");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.statusSQR === 1
                        ? "btn btn-table-sort plus active"
                        : "btn btn-table-sort plus"
                    }
                    buttonIcon={ComonIcons.Plus}
                    buttonName="Added"
                    buttonValue={
                      this.state.sqrButtonValues[1]
                        ? numEn(this.state.sqrButtonValues[1])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(1, "sqr");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.statusSQR === 2
                        ? "btn btn-table-sort minus active"
                        : "btn btn-table-sort minus"
                    }
                    buttonIcon={ComonIcons.Minus}
                    buttonName="Excluded"
                    buttonValue={
                      this.state.sqrButtonValues[2]
                        ? this.state.sqrButtonValues[2]
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(2, "sqr");
                    }}
                  />
                  <ActionButton
                    buttonClass={
                      this.state.statusSQR === 3
                        ? "btn btn-table-sort arrow active"
                        : "btn btn-table-sort arrow"
                    }
                    buttonIcon={ComonIcons.RightArrow}
                    buttonName="Follow up"
                    buttonValue={
                      this.state.sqrButtonValues[3]
                        ? numEn(this.state.sqrButtonValues[3])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(3, "sqr");
                    }}
                  />

                  <ActionButton
                    buttonClass={"btn btn-table-sort brand"}
                    buttonIcon={ComonIcons.table_brand}
                    buttonName="Brand"
                    buttonValue={0}
                  />

                  <ActionButton
                    buttonClass={
                      this.state.statusSQR === 4
                        ? "btn btn-table-sort star active"
                        : "btn btn-table-sort star"
                    }
                    buttonIcon={ComonIcons.Star}
                    buttonName="Competition"
                    buttonValue={
                      this.state.sqrButtonValues[4]
                        ? numEn(this.state.sqrButtonValues[4])
                        : 0
                    }
                    onClick={() => {
                      this.actionButton(4, "sqr");
                    }}
                  />
                </div>
              </ul>
            </div>
            <div className="custom-grid">
              <div className="custom-app-table sqr-custom-app-table mt-2 horizontal-responsive-table text-td-black">
                <Table responsive>
                  <thead>
                    <SqrHead
                      accountValues={this.state.totalSQRSummary}
                      dataSetValue={sqrSetValue}
                      dataSetPercentValue={[this.state.sqrPercentage]}
                      exportCsv={() => this.exportCSV("sqr")}
                      allKeyWords={this.state.allKeywordsSQR}
                      onChangeAllKeywords={() => {
                        this.allKeywords("sqr");
                      }}
                      totalValue={sqrTotalValue}
                      resetCondition={
                        this.state.searchSQR.length > 0 ||
                        this.state.impSQRInp.length > 0 ||
                        this.state.clicksSQRInp.length > 0 ||
                        this.state.conversionsSQRInp.length > 0 ||
                        this.state.cpcSQRInp.length > 0 ||
                        this.state.ctrSQRInp.length > 0 ||
                        this.state.cpaSQRInp.length > 0 ||
                        this.state.costSQRInp.length > 0 ||
                        this.state.valueSQRInp.length > 0 ||
                        this.state.indexSQR.length > 0 ||
                        this.state.microsoftSQR.value.length > 0 ||
                        this.state.edgeSQR.value.length > 0 ||
                        this.state.allKeywordsSQR === true
                      }
                      resetClicked={() => {
                        this.resetSQR();
                      }}
                      onChangeSearch={e => {
                        this.searchSQR(e, "");
                      }}
                      searchValue={this.state.searchSQR}
                    />
                    <tr className="main-title ">
                      <th className="chk-col" colSpan="4">
                        <div className="d-flex align-items-center">
                          {this.state.statusSQR === 0 ? (
                            <div className="d-inline-flex">
                              {this.state.undoListSQR.length > 0 ? (
                                <button
                                  className="btn btn-tb-export undo transparent"
                                  type="btn"
                                  onClick={() => {
                                    this.undoAction("sqr");
                                  }}
                                >
                                  {ComonIcons.Refresh}{" "}
                                  <span className="ml-1">Undo</span>
                                </button>
                              ) : (
                                <button
                                  className="btn btn-tb-export undo blue-border"
                                  type="btn"
                                  disabled
                                >
                                  {ComonIcons.Refresh}{" "}
                                  <span className="ml-1">Undo</span>
                                </button>
                              )}
                            </div>
                          ) : null}
                        </div>
                      </th>
                      <th>
                        <div className=" ext-section">
                          <div className="true ext-clm">{ComonIcons.Edge}</div>
                          <div className="true ext-clm">
                            {ComonIcons.Microsoft}
                          </div>
                        </div>
                      </th>
                      <th
                        className={
                          this.state.orderKeySQR === "impressions"
                            ? "imp-cl ir-cl ir-right active"
                            : "imp-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "impressions" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "impressions" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("impressions", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("impressions", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Imp.
                      </th>
                      <th className="Imp-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "clicks"
                            ? "click-cl ir-cl ir-right active"
                            : "click-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "clicks" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "clicks" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("clicks", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("clicks", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Clicks
                      </th>
                      <th className="click-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "cpc"
                            ? "cpc-cl ir-cl ir-right active"
                            : "cpc-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "cpc" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "cpc" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("cpc", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("cpc", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CPC
                      </th>
                      <th className="cpc-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "ctr"
                            ? "ctr-cl ir-cl ir-right active"
                            : "ctr-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "ctr" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "ctr" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("ctr", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("ctr", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CTR
                      </th>
                      <th className="ctr-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "cost"
                            ? "cost-cl ir-cl ir-right active"
                            : "cost-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "cost" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "cost" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("cost", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("cost", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Cost
                      </th>
                      <th className="cost-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "conversions"
                            ? "conv-cl ir-cl ir-right active"
                            : "conv-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "conversions" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "conversions" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("conversions", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("conversions", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Conv.
                      </th>
                      <th className="conv-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "cpa"
                            ? "cpa-cl ir-cl ir-right active"
                            : "cpa-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "cpa" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "cpa" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR("cpa", "ascend");
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR("cpa", "descend");
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        CPA
                      </th>
                      <th className="cpa-cl percent"></th>
                      <th
                        className={
                          this.state.orderKeySQR === "conversion_value"
                            ? "value-cl ir-cl ir-right active"
                            : "value-cl ir-cl ir-right"
                        }
                        onMouseEnter={() =>
                          this.setState({ orderKeySQR: "conversion_value" })
                        }
                      >
                        {" "}
                        <span className="sorting-arrow fade-in-custom">
                          {this.state.orderKeySQR === "conversion_value" ? (
                            this.state.orderSQR === "descend" ? (
                              <ArrowDown
                                onClick={() => {
                                  this.changeOrderSQR(
                                    "conversion_value",
                                    "ascend"
                                  );
                                }}
                              />
                            ) : (
                              <ArrowUp
                                onClick={() => {
                                  this.changeOrderSQR(
                                    "conversion_value",
                                    "descend"
                                  );
                                }}
                              />
                            )
                          ) : null}
                        </span>
                        Value
                      </th>
                      {this.state.statusSQR === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}
                      {this.state.statusSQR !== 0 ? (
                        <th
                          className="count-cl ir-cl ir-right text-left date-padding"
                          colSpan="3"
                          onMouseEnter={() =>
                            this.setState({ orderKeySQR: "modified" })
                          }
                        >
                          <span className="sorting-arrow fade-in-custom">
                            {this.state.orderKeySQR === "modified" ? (
                              this.state.orderSQR === "descend" ? (
                                <ArrowDown
                                  onClick={() => {
                                    this.changeOrderSQR("modified", "ascend");
                                  }}
                                />
                              ) : (
                                <ArrowUp
                                  onClick={() => {
                                    this.changeOrderSQR("modified", "descend");
                                  }}
                                />
                              )
                            ) : null}
                          </span>
                          Date Added
                        </th>
                      ) : null}
                      {this.state.statusSQR === 0 ? (
                        <th className="count-cl ir-cl ir-right" colSpan="1">
                          Index
                        </th>
                      ) : null}
                      {this.state.statusSQR === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}
                    </tr>

                    <tr className="main-title tbody-border-bottom bottom-black">
                      <th className="chk-col" colSpan="4">
                        <div className="d-flex align-items-center">
                          {this.state.statusSQR === 0 ||
                          this.state.statusSQR === "" ? (
                            <div className="d-inline-flex align-items-center table-icons-fn">
                              <div
                                className="d-inline-flex plus tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("sqr", 1);
                                }}
                              >
                                {ComonIcons.Plus}
                              </div>
                              <div
                                className="d-inline-flex minus tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("sqr", 2);
                                }}
                              >
                                {ComonIcons.Minus}
                              </div>
                              <div
                                className="d-inline-flex right-arrow tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("sqr", 3);
                                }}
                              >
                                {ComonIcons.RightArrow}
                              </div>
                              <div className="d-inline-flex brand tb-ic">
                                {ComonIcons.brandbucket}
                              </div>

                              <div
                                className="d-inline-flex star tb-ic"
                                onClick={() => {
                                  this.updateSQRTerm("sqr", 4);
                                }}
                              >
                                {ComonIcons.Star}
                              </div>
                            </div>
                          ) : null}

                          <div className="counter-block">
                            <div className="d-inline-flex block-1">
                              <h5 className="ib-tx-black mb-0 ">Search Term</h5>
                            </div>
                            <div className="d-inline-flex word-counter block-2"></div>
                          </div>
                        </div>
                      </th>
                      <th>
                        <div className=" ext-section">
                          <div className="true ext-clm pointer custom-arrow-hide">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              value={this.state.edgeSQR}
                              name="color"
                              options={SELECT_OPTIONS_ADS}
                              onChange={e => {
                                this.changeAd(e, "googleAdsPresence");
                              }}
                              isSearchable={false}
                            />
                          </div>
                          <div className="true ext-clm pointer custom-arrow-hide">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              value={this.state.microsoftSQR}
                              name="color"
                              options={SELECT_OPTIONS_ADS}
                              onChange={e => {
                                this.changeAd(e, "bingAdsPresence");
                              }}
                              isSearchable={false}
                            />
                          </div>
                        </div>
                      </th>

                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.impSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "impSQROp",
                                "impressions",
                                "sqr",
                                "op",
                                this.state.impSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.impSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "impSQRInp",
                                "impressions",
                                "sqr",
                                "ip",
                                this.state.impSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="Imp-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.clicksSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "clicksSQROp",
                                "clicks",
                                "sqr",
                                "op",
                                this.state.clicksSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.clicksSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "clicksSQRInp",
                                "clicks",
                                "sqr",
                                "ip",
                                this.state.clicksSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="click-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.cpcSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "cpcSQROp",
                                "cpc",
                                "sqr",
                                "op",
                                this.state.cpcSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.cpcSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "cpcSQRInp",
                                "cpc",
                                "sqr",
                                "ip",
                                this.state.cpcSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="cpc-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.ctrSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "ctrSQROp",
                                "ctr",
                                "sqr",
                                "op",
                                this.state.ctrSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.ctrSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "ctrSQRInp",
                                "ctr",
                                "sqr",
                                "ip",

                                this.state.ctrSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="ctr-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.costSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "costSQROp",
                                "cost",
                                "sqr",
                                "op",
                                this.state.costSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.costSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "costSQRInp",
                                "cost",
                                "sqr",
                                "ip",
                                this.state.costSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="cost-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.conversionsSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "conversionsSQROp",
                                "conversions",
                                "sqr",
                                "op",
                                this.state.conversionsSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.conversionsSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "conversionsSQRInp",
                                "conversions",
                                "sqr",
                                "ip",

                                this.state.conversionsSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="conv-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.cpaSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "cpaSQROp",
                                "cpa",
                                "sqr",
                                "op",
                                this.state.cpaSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.cpaSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "cpaSQRInp",
                                "cpa",
                                "sqr",
                                "ip",

                                this.state.cpaSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>
                      <th className="cpa-cl percent"></th>
                      <th className="Imp-cl ir-cl ir-right select-drp-th">
                        <div className="custom-arrow-hide table-input-with-drp">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            value={this.state.valueSQROp}
                            name="color"
                            options={SELECT_OPTIONS_ARROW}
                            onChange={e => {
                              this.changeValue(
                                e,
                                "valueSQROp",
                                "conversionValue",
                                "sqr",
                                "op",
                                this.state.valueSQRInp
                              );
                            }}
                            isSearchable={false}
                          />
                          <Input
                            type="number"
                            name="counter"
                            id="counter"
                            placeholder=""
                            value={this.state.valueSQRInp}
                            onChange={e => {
                              this.changeValue(
                                e.target.value,
                                "valueSQRInp",
                                "conversionValue",
                                "sqr",
                                "ip",
                                this.state.valueSQROp.value
                              );
                            }}
                          />
                        </div>
                      </th>

                      {this.state.statusSQR === 0 ? (
                        <th className="value-cl percent"></th>
                      ) : null}
                      {this.state.statusSQR !== 0 ? (
                        <th
                          className="count-cl ir-cl ir-right text-left date-padding"
                          colSpan="3"
                        >
                          <div
                            className="refresh-blk pl-0"
                            onClick={() => this.updateSQRTerm("sqr", 0)}
                          >
                            {ComonIcons.Refresh_2}
                          </div>
                        </th>
                      ) : null}
                      {this.state.statusSQR === 0 ? (
                        <th
                          className="Imp-cl ir-cl ir-right select-drp-th index-ctr-drp"
                          colSpan={this.state.statusSQR === 0 ? "1" : "2"}
                        >
                          {" "}
                          <div className="custom-arrow-hide table-input-with-drp">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              value={this.state.indexSQR}
                              name="color"
                              options={SELECT_OPTIONS_INDEX}
                              onChange={e => {
                                this.changeIndex(
                                  e,

                                  "sqr"
                                );
                              }}
                              isSearchable={false}
                            />
                          </div>
                        </th>
                      ) : null}
                      {this.state.statusSQR === 0 ? (
                        <th className="count-cl percent"></th>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody>
                    {this.props.sqrData && this.props.sqrData.length ? (
                      this.props.sqrData.map(sqr => {
                        return (
                          <tr className="tbody-border-bottom" key={sqr.term}>
                            <td className="chk-col" colSpan="4">
                              <div className="d-flex align-items-center">
                                <div className="d-inline-flex align-items-center table-icons-fn">
                                  <div
                                    className={
                                      sqr.status === 1
                                        ? "d-inline-flex plus tb-ic active"
                                        : "d-inline-flex plus tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(1, "sqr", sqr.term);
                                    }}
                                  >
                                    {ComonIcons.Plus}
                                  </div>
                                  <div
                                    className={
                                      sqr.status === 2
                                        ? "d-inline-flex minus tb-ic active"
                                        : "d-inline-flex minus tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(2, "sqr", sqr.term);
                                    }}
                                  >
                                    {ComonIcons.Minus}
                                  </div>
                                  <div
                                    className={
                                      sqr.status === 3
                                        ? "d-inline-flex right-arrow tb-ic active"
                                        : "d-inline-flex right-arrow tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(3, "sqr", sqr.term);
                                    }}
                                  >
                                    {ComonIcons.RightArrow}
                                  </div>

                                  <div
                                    className={
                                      sqr.status === 4
                                        ? "d-inline-flex brand tb-ic active"
                                        : "d-inline-flex brand tb-ic"
                                    }
                                  >
                                    {ComonIcons.brandbucket}
                                  </div>

                                  <div
                                    className={
                                      sqr.status === 4
                                        ? "d-inline-flex star tb-ic active"
                                        : "d-inline-flex star tb-ic"
                                    }
                                    onClick={() => {
                                      this.updateSQR(4, "sqr", sqr.term);
                                    }}
                                  >
                                    {ComonIcons.Star}
                                  </div>
                                </div>

                                <div className="counter-block">
                                  <div className="d-inline-flex ">
                                    <h5
                                      className="ib-tx-primary mb-0 "
                                      onClick={() =>
                                        this.searchSQR(null, sqr.term)
                                      }
                                    >
                                      {sqr.term}
                                    </h5>
                                    <div className="search-td-tab">
                                      {" "}
                                      <ul>
                                        <li>
                                          <div
                                            className="c-pointer"
                                            onClick={() =>
                                              this.searchQuery(sqr.term)
                                            }
                                          >
                                            {ComonIcons.Search}
                                          </div>
                                        </li>
                                        <li>
                                          <div
                                            className="c-pointer"
                                            onClick={() =>
                                              this.searchSite(sqr.term)
                                            }
                                          >
                                            {ComonIcons.search_lt}
                                          </div>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className=" ext-section">
                                {sqr.aggr_google_ads_presence >= 3 ? (
                                  <div className="true ext-clm pointer">
                                    {ComonIcons.True}
                                  </div>
                                ) : (
                                  <div className="true ext-clm pointer">
                                    {ComonIcons.closeDek}
                                  </div>
                                )}
                                {sqr.aggr_bing_ads_presence >= 3 ? (
                                  <div className="true ext-clm pointer">
                                    {ComonIcons.True}
                                  </div>
                                ) : (
                                  <div className="true ext-clm pointer">
                                    {ComonIcons.closeDek}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="Imp-cl ir-cl ir-right">
                              {sqr.impressions ? numEn(sqr.impressions) : 0}
                            </td>
                            <td className="Imp-cl percent"></td>
                            <td className="click-cl ir-cl ir-right">
                              {sqr.clicks ? numEn(sqr.clicks) : 0}
                            </td>
                            <td className="click-cl percent"></td>
                            <td className="cpc-cl ir-cl ir-right">
                              {sqr.ctr ? numPrice(sqr.cpc) : "$0"}
                            </td>
                            <td className="cpc-cl percent"></td>
                            <td className="ctr-cl ir-cl ir-right">
                              {sqr.cpc ? sqr.ctr.toFixed(2) : 0}%
                            </td>
                            <td className="ctr-cl percent"></td>
                            <td className="cost-cl ir-cl ir-right">
                              {sqr.cost ? numPrice(sqr.cost) : "$0"}
                            </td>
                            <td className="cost-cl percent"></td>
                            <td className="conv-cl ir-cl ir-right">
                              {sqr.conversions ? numEn(sqr.conversions) : 0}
                            </td>
                            <td className="conv-cl percent"></td>
                            <td className="cpa-cl ir-cl ir-right">
                              {sqr.cpa ? numPrice(sqr.cpa) : "$0"}
                            </td>
                            <td className="cpa-cl percent"></td>
                            <td className="value-cl ir-cl ir-right ">
                              {sqr.conversion_value
                                ? signNum(sqr.conversion_value)
                                : "$0"}
                            </td>

                            {this.state.statusSQR === 0 ? (
                              <td className="value-cl percent"></td>
                            ) : null}
                            {this.state.statusSQR !== 0 ? (
                              <td
                                className="count-cl ir-cl ir-right data-clm date-padding"
                                colSpan="3"
                              >
                                <div className="added-data-clm">
                                  <div
                                    className="user-blk"
                                    data-tip={
                                      this.state.statusSQR !== 0
                                        ? this.getUser(sqr.modified_by)[1]
                                        : ""
                                    }
                                  >
                                    {this.getUser(sqr.modified_by)[0].length ===
                                      1 ||
                                    this.getUser(sqr.modified_by)[0].length ===
                                      2 ? (
                                      <div className="chat-avatar">
                                        <div className="avatar m-0">
                                          <div className="avatar-with-text">
                                            {this.getUser(sqr.modified_by)[0]}
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      <img
                                        src={this.getUser(sqr.modified_by)[0]}
                                        className="img-fluid"
                                        alt="user-img"
                                      />
                                    )}
                                  </div>
                                  <ReactTooltip />
                                  <div
                                    className="user-date-blk"
                                    data-tip={moment(sqr.modified).format(
                                      "DD/MM/YYYY"
                                    )}
                                  >
                                    <h5 className="mb-0  ib-tx-fifth">
                                      {moment(sqr.modified).format(
                                        "DD/MM/YYYY"
                                      )}
                                    </h5>
                                  </div>
                                  <ReactTooltip />
                                  <div
                                    className="refresh-blk"
                                    onClick={() =>
                                      this.updateSQR(0, "sqr", sqr.term)
                                    }
                                  >
                                    {ComonIcons.Refresh_2}
                                  </div>
                                </div>
                              </td>
                            ) : null}
                            {this.state.statusSQR === 0 ? (
                              <td
                                className="count-cl ir-cl ir-right"
                                colSpan="1"
                              ></td>
                            ) : null}
                            {this.state.statusSQR === 0 ? (
                              <td className="count-cl percent"></td>
                            ) : null}
                          </tr>
                        );
                      })
                    ) : (
                      <tr className="no-data-available">
                        <td
                          colSpan="23"
                          style={{ padding: "60px", textAlign: "center" }}
                        >
                          {this.state.sqrDataError}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
                {this.props.sqrPagination &&
                this.props.ngramPagination &&
                this.props.sqrData.length ? (
                  <SQRPagination
                    type="sqr"
                    nCurrentPage={this.state.nCurrentPage}
                    sCurrentPage={this.state.sCurrentPage}
                    ngramCount={
                      this.props.ngramPagination
                        ? this.props.ngramPagination.count
                        : 0
                    }
                    sqrCount={
                      this.props.sqrPagination
                        ? this.props.sqrPagination.count
                        : 0
                    }
                    pagination={this.pagination}
                    backNext={this.backNext}
                  />
                ) : null}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    NGramSummary: state.sqrReducer.ngram.summary,
    SQRSummary: state.sqrReducer.sqr.summary,
    NGramTotal: state.sqrReducer.ngram.totals,
    SQRTotal: state.sqrReducer.sqr.totals,
    SQRStandard: state.sqrReducer.sqrStandard,
    SQRScore: state.sqrReducer.sqrScoreMetrics,
    businessId: state.business.businessId,
    ngramData: state.sqrReducer.ngram.results,
    sqrData: state.sqrReducer.sqr.results,
    ngramPagination: state.sqrReducer.ngram.pagination,
    sqrPagination: state.sqrReducer.sqr.pagination,
    syncData: state.sqrReducer.syncData
  };
};
export default connect(mapStateToProps, {
  getSqrStandard,
  getSqrScoreMetricPercents,
  getSqr,
  getNgram,
  getAccounts,
  handleSyncs,
  getSqrReport,
  setBusinessStandard,
  handleNegativeKeywords,
  updateSQR
})(Sqr);
