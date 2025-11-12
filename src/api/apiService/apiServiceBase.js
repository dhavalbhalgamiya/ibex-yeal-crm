import apiEndpoints from "./apiEndpoints";
import { getToken } from "../index";

// eslint-disable-next-line import/no-cycle
import {
  mapBusiness,
  mapGroup,
  mapSQRResults,
  mapTypedSummary,
  mapUser,
  mapAccount,
  mapTask,
  mapScoreSettings,
  mapTaskHistory,
  mapSupporterScore,
  mapReport,
  mapBudget,
  mapCampaign,
  mapCampaignGroupSettings,
  mapCampaignGroupSettingsRevert,
  mapRevertBudget
} from "./mappers";

import * as methods from "./methods";

import { API_ROOT_URL, LOCAL_STORAGE_TOKEN, apiCall } from "./apiUtils";

class ApiService {
  _instance;
  _token;
  _apiRoot = API_ROOT_URL;
  _msToken;

  constructor() {
    this.getToken(true);
  }

  async getUploadUrl(section, instanceId) {
    const tokenData = await this.getToken();

    return methods.getUploadUrl(section, instanceId, tokenData.token);
  }

  async fetch(endpoint, args, params, auth) {
    let url;
    if (typeof endpoint === "object" && endpoint !== null) {
      url = endpoint.url;
    } else {
      url = endpoint;
    }
    params = params || {};
    args = args || {};
    endpoint = endpoint || {};

    const method = params.method || endpoint.method || "GET";

    if (auth === undefined || auth) {
      args.token = (await this.getToken()).token;
    }

    if (args && args.replace) {
      Object.entries(args.replace).forEach(([k, v]) => {
        url = url.replace(k, v || "");
      });
      delete args.replace;
    }

    // Do not use cache on refresh
    // if (params.refresh) {
    //   args.forced = true
    // }

    if (params === undefined) params = {};

    if (params.body && typeof params.body !== "string") {
      params.body = JSON.stringify(params.body);
    }

    let path;
    if (url.match(/^http/) === null) {
      path = `${this._apiRoot}/${url.replace(/^\//, "")}?`;
    } else {
      path = `${url}?`;
    }
    path += Object.entries(args).reduce((res, param) => {
      if (res) res += "&";
      return `${res}${param[0]}=${param[1] || ""}`;
    }, "");

    const { json } = await apiCall(path, { ...params, method });

    if (json.ok) {
      return json.payload;
    }
    if (json.error) {
      throw Error(json.error);
    }

    return null;
  }

  async refreshMsToken() {
    try {
      this._msToken = await this.fetch("/ms_graph/token");
    } catch (err) {
      const tokenData = await this.getToken(); // TODO: rewrite
      window.location.href = `${API_ROOT_URL}/ms_graph/login?token=${tokenData.token}`;
    }
  }

  async msFetch(...args) {
    if (!this._msToken) {
      await this.refreshMsToken();
    }

    args[1] = args[1] || {};
    args[1].headers = args[1].headers || {};
    args[1].headers.Authorization = this._msToken;

    let result = await fetch(...args);

    if (result.status === 401) {
      await this.refreshMsToken();
      args[1].headers.Authorization = this._msToken;
      result = await fetch(...args);
    }
    return result;
  }

  setToken(token) {
    this._token = token;
    localStorage.setItem(LOCAL_STORAGE_TOKEN, JSON.stringify(token));
  }

  async getToken(needValidation = false) {
    let maybeToken;

    try {
      maybeToken = JSON.parse(localStorage.getItem(LOCAL_STORAGE_TOKEN));
    } catch {
      maybeToken = null;
    }

    if (maybeToken && needValidation) {
      const tokenIsValid = await this.validateToken(maybeToken);

      if (!tokenIsValid) {
        maybeToken = null;
      }
    }

    if (maybeToken) {
      return maybeToken;
    }

    maybeToken = await this.createToken();
    if (!maybeToken) {
      throw new Error("Token creation failed");
    }

    this.setToken(maybeToken);
    return this._token;
  }

  async createToken() {
    const { url, method } = apiEndpoints.auth.create_token;
    const path = `${API_ROOT_URL}/${url}`;

    const { json } = await apiCall(path, { method });

    if (json.ok) {
      return json.payload;
    }

    return false;
  }

  async validateToken(tokenData) {
    const { token } = tokenData;
    const { url, method } = apiEndpoints.auth.validate_token;
    const path = `${API_ROOT_URL}/${url}?token=${token}`;

    const { json } = await apiCall(path, { method });
    return json.ok;
  }

  async signUp() {
    throw new Error("Not implemented yet");
  }

  async loginIn(params) {
    const tokenData = await getToken();
    const json = await methods.loginIn(tokenData, params);

    if (json.ok) {
      const me = await this.getMe();
      return me;
    }

    return json;
  }

  async logOut() {
    const tokenData = await this.getToken();
    const json = await methods.logout(tokenData);
    return json;
  }

  async microsoftLogIn() {
    throw new Error("Not implemented yet");
  }

  async getMe() {
    const tokenData = await this.getToken();
    const json = await methods.getMe(tokenData);

    if (json.ok) return json;

    return false;
  }

  async setPassword(password) {
    const tokenData = await this.getToken();
    const json = await methods.setPassword(tokenData, password);
    return json.ok ? json : false;
  }

  async getBusinesses({ signal, ...params } = {}, all) {
    const tokenData = await this.getToken();
    const result = {
      groups: [],
      businesses: []
    };

    let businessesJson = methods.getBusinesses(
      tokenData,
      { signal, ...params },
      all
    );
    let groupsJson = methods.getBusinessGroups(
      tokenData,
      { signal, ...params },
      all
    );
    [businessesJson, groupsJson] = await Promise.all([
      businessesJson,
      groupsJson
    ]);

    if (businessesJson.json.ok) {
      result.businesses = businessesJson.json.payload.map(mapBusiness);
    }

    if (groupsJson.json.ok) {
      result.groups = groupsJson.json.payload.map(mapGroup);
    }

    return result;
  }

  async createBusinessGroup(params) {
    const tokenData = await this.getToken();
    const json = await methods.createBusinessGroup(tokenData, params);
    if (json.ok) return mapGroup(json.payload);

    return null;
  }

  async updateBusinessGroup(businessGroupId, params) {
    const tokenData = await this.getToken();
    const json = await methods.updateBusinessGroup(
      tokenData,
      businessGroupId,
      params
    );
    if (json.ok) return mapGroup(json.payload);

    return null;
  }

  getBusinessNewParams(params) {
    return methods.getBusinessNewParams(params);
  }

  async createBusiness(params) {
    const tokenData = await this.getToken();
    const json = await methods.createBusiness(tokenData, params);
    if (json.ok) return mapBusiness(json.payload);

    return null;
  }

  async updateBusiness(businessId, params) {
    const tokenData = await this.getToken();
    const json = await methods.updateBusiness(tokenData, businessId, params);
    if (json.ok) return mapBusiness(json.payload);

    return null;
  }

  async getBusinessOnboarding(businessId) {
    const tokenData = await this.getToken();
    const json = await methods.getBusinessOnboarding(tokenData, businessId);
    return json.ok ? json.payload.body : null;
  }

  async setBusinessOnboarding(businessId, data) {
    const tokenData = await this.getToken();
    const json = await methods.setBusinessOnboarding(
      tokenData,
      businessId,
      data
    );
    if (json.ok) return json.payload;

    return null;
  }

  async confirmBusinessDocument(budgetId, document) {
    const tokenData = await this.getToken();
    const json = await methods.confirmBusinessDocument(
      tokenData,
      budgetId,
      document
    );
    if (json.ok) return json.payload;

    return { date: null };
  }

  async getBusinessCampaignGroupById(campaignGroupId) {
    const tokenData = await this.getToken();
    const json = await methods.getBusinessCampaignGroupById(
      tokenData,
      campaignGroupId
    );
    if (json.ok) return mapCampaignGroupSettings(json.payload);

    return null;
  }

  async createBusinessCampaignGroup(accountId, body) {
    const tokenData = await this.getToken();

    const json = await methods.createBusinessCampaignGroup(
      tokenData,
      accountId,
      mapCampaignGroupSettingsRevert(body)
    );
    if (json.ok) return mapCampaignGroupSettings(json.payload);

    return null;
  }

  async updateBusinessCampaignGroupById(campaignGroupId, body) {
    const tokenData = await this.getToken();

    const json = await methods.updateBusinessCampaignGroupById(
      tokenData,
      campaignGroupId,
      mapCampaignGroupSettingsRevert(body)
    );
    if (json.ok) return mapCampaignGroupSettings(json.payload);

    return null;
  }

  async getBusinessCampaignChoices(accountId, params) {
    const tokenData = await this.getToken();
    const json = await methods.getBusinessCampaignChoices(
      tokenData,
      accountId,
      params
    );
    if (json.ok) return json.payload.map(mapCampaign);

    return null;
  }

  async getBusinessBudgets(businessId, month) {
    const tokenData = await this.getToken();
    const json = await methods.getBusinessBudgets(tokenData, businessId, month);
    if (json.ok) return mapBudget(json.payload);

    return null;
  }

  async updateBusinessAccount(businessId, accountId, request) {
    const tokenData = await this.getToken();
    const json = await methods.updateBusinessAccount(
      tokenData,
      businessId,
      accountId,
      request
    );
    if (json.ok) return json.payload;

    return {};
  }

  async setBusinessStandard(businessId, request) {
    const tokenData = await this.getToken();
    const json = await methods.setBusinessStandard(
      tokenData,
      businessId,
      request
    );
    if (json.ok) return json.payload;

    return {};
  }

  async handleExtensions(businessId, campaignId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleExtensions(
      tokenData,
      businessId,
      campaignId,
      request
    );
    if (json.ok) return json.payload;

    return undefined;
  }

  async updateBusinessBudgets(businessId, month, params) {
    const tokenData = await this.getToken();
    const json = await methods.updateBusinessBudgets(
      tokenData,
      businessId,
      month,
      mapRevertBudget(params)
    );
    if (json.ok) return mapBudget(json.payload);

    return undefined;
  }

  async handleBusiness(businessId, part, request, query) {
    const tokenData = await this.getToken();
    const json = await methods.handleBusiness(
      tokenData,
      businessId,
      part,
      request,
      query
    );
    if (json.ok) return json.payload;

    return null;
  }

  async getBusinessReport(businessId, params) {
    const tokenData = await this.getToken();
    const json = await methods.getBusinessReport(tokenData, businessId, params);
    if (json.ok) return json.payload.map(mapReport);

    return [];
  }

  async getSqrReport(businessId, reportType, query, dateRange) {
    const tokenData = await this.getToken();
    const result = await methods.getSqrReport(
      tokenData,
      businessId,
      reportType,
      query,
      dateRange
    );
    return result;
  }

  async getBusinessAdwordsAndDeviceReport(
    businessId,
    reportType = "adwords_report"
  ) {
    const tokenData = await this.getToken();
    const blob = await methods.getBusinessAdwordsAndDeviceReport(
      tokenData,
      businessId,
      reportType
    );
    return blob;
  }

  async getUsers(params) {
    const tokenData = await this.getToken();
    const json = await methods.getUsers(tokenData, params);
    if (json.ok) return json.payload.map(mapUser);

    return [];
  }

  // async getSummaries(params, businessId = null) {
  //   const tokenData = await this.getToken();
  //   const json = await methods.getSummaries(tokenData, params, businessId = null);

  //   const getSingleBusiness = (data) => {
  //     if (data.model_type === 'business') {
  //       return data;
  //     }

  //     // eslint-disable-next-line
  //     return data.sub_summaries.find((item) => item.model._id === businessId);
  //   };

  //   if (json.ok) {
  //     return businessId
  //       ? mapTypedSummary(getSingleBusiness(json.payload.results[0]))
  //       : {
  //         pagination: {
  //           count: json.payload.pagination.count,
  //           page: json.payload.pagination.page,
  //           pageSize: json.payload.pagination.page_size,
  //         },
  //         results: json.payload.results.map((summary) => mapTypedSummary(summary)),
  //       };
  //   }

  //   return { pagination: {}, results: [] };
  // }

  async getSummaries(params, businessId = null) {
    const tokenData = await this.getToken();
    const { url, method } = apiEndpoints.summaries.fetch;
    const month = params.q.month.split("-").reverse().join("-");
    const path = `${this._apiRoot}/${url}?token=${tokenData.token}&with_sub_summaries=true&business_id=${businessId}`;
    const extraParams = [];

    for (const [key, value] of Object.entries(params.q)) {
      if (!value || value === undefined) {
        continue;
      }

      if (key === "month") {
        extraParams.push({ key: "month", value: month });
        continue;
      }

      if (key === "manager") {
        extraParams.push({ key: "manager_id", value });
        continue;
      }

      extraParams.push({ key, value });
    }

    const callPath =
      path + extraParams.map(({ key, value }) => `&${key}=${value}`).join("");
    const { json } = await apiCall(callPath, { method, ...params });

    const getSingleBusiness = data => {
      if (!data) {
        return undefined;
      }

      if (data.model_type === "business") {
        return data;
      }

      // eslint-disable-next-line
      return data.sub_summaries.find(item => item.model._id === businessId);
    };

    if (json.ok) {
      return businessId
        ? mapTypedSummary(getSingleBusiness(json.payload.results[0]))
        : {
            pagination: {
              count: json.payload.pagination.count,
              page: json.payload.pagination.page,
              pageSize: json.payload.pagination.page_size
            },
            results: json.payload.results.map(summary =>
              mapTypedSummary(summary)
            )
          };
    }

    return { pagination: {}, results: [] };
  }

  async getScoreSettings(params, date = null) {
    const tokenData = await this.getToken();
    const json = await methods.getScoreSettings(tokenData, params, date);
    if (json.ok) return mapScoreSettings(json.payload[0]);

    return undefined;
  }

  async getTasks(params) {
    const tokenData = await this.getToken();
    const json = await methods.getTasks(tokenData, params);

    if (json.ok) {
      const { results } = json.payload;
      const isFiltered = results.map(({ key }) => key).some(Boolean);
      let data;

      if (isFiltered) {
        data = results.map(({ key, tasks }) => [
          key || "UNKNOWN",
          tasks.map(mapTask)
        ]);
      } else {
        data = [["NONE", results.map(mapTask)]];
      }

      return {
        pagination: {
          count: json.payload.pagination.count,
          page: json.payload.pagination.page,
          pageSize: json.payload.pagination.page_size
        },
        results: data
      };
    }

    return { pagination: {}, results: [] };
  }

  async getTaskById(params, taskId) {
    const tokenData = await this.getToken();
    const json = await methods.getTaskById(tokenData, params, taskId);

    return json.ok ? mapTask(json.payload) : undefined;
  }

  async updateTaskWatchersById(taskId, userId, action) {
    const tokenData = await this.getToken();
    const json = await methods.updateTaskWatchersById(
      tokenData,
      taskId,
      userId,
      action
    );

    return json.ok ? mapTask(json.payload) : false;
  }

  async addNote(data) {
    const tokenData = await this.getToken();
    const json = await methods.addNote(tokenData, data);
    return json.ok ? mapTask(json.payload) : false;
  }

  async commentTaskById(taskId, comment) {
    const tokenData = await this.getToken();
    const json = await methods.commentTaskById(tokenData, taskId, comment);
    return json.ok ? mapTaskHistory(json.payload) : false;
  }

  async likeCommentById(commentId, like) {
    const tokenData = await this.getToken();
    const json = await methods.likeCommentById(tokenData, commentId, like);
    return json.ok ? json.payload.likes : false;
  }

  async handleComments(commentId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleComments(tokenData, commentId, request);
    return json.ok ? json.payload : null;
  }

  async handleFeed(feedId, query) {
    const tokenData = await this.getToken();
    const json = await methods.handleFeed(tokenData, feedId, query);
    return json.ok ? json.payload : null;
  }

  async handleSavedReports(reportId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleSavedReports(tokenData, reportId, request);
    return json.ok ? json.payload : null;
  }

  async handleMeetingReports(request) {
    const tokenData = await this.getToken();
    const json = await methods.handleMeetingReports(tokenData, request);
    return json.ok ? json.payload : [];
  }

  async handleAttachments(attachmentId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleAttachments(
      tokenData,
      attachmentId,
      request
    );
    return json.ok ? json.payload : [];
  }

  async handlePushSubscription(request) {
    const tokenData = await this.getToken();
    const json = await methods.handlePushSubscription(tokenData, request);
    return json.ok ? json.payload : [];
  }

  async handleScoreSettings(settingId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleScoreSettings(
      tokenData,
      settingId,
      request
    );
    return json.ok ? json.payload : [];
  }

  revertTaskStatuses(status) {
    return methods.revertTaskStatuses(status);
  }

  async updateTaskById(taskId, items, params) {
    const tokenData = await this.getToken();
    const json = await methods.updateTaskById(tokenData, taskId, items, params);
    return json.ok ? mapTask(json.payload) : false;
  }

  async markTaskAsSeen(taskId) {
    const tokenData = await this.getToken();
    const json = await methods.markTaskAsSeen(tokenData, taskId);
    return json.ok ? mapTask(json.payload) : false;
  }

  async createNewTask(items, params) {
    const tokenData = await this.getToken();
    const json = await methods.createNewTask(tokenData, items, params);
    return json.ok ? mapTask(json.payload) : false;
  }

  async deleteTaskById(taskId, withSubtasks, params) {
    const tokenData = await this.getToken();
    const json = await methods.deleteTaskById(
      tokenData,
      taskId,
      withSubtasks,
      params
    );
    return json.ok ? json.payload : false;
  }

  async deleteAttachmentById(attachmentId, params) {
    const tokenData = await this.getToken();
    const json = await methods.deleteAttachmentById(
      tokenData,
      attachmentId,
      params
    );
    return json.ok ? json.payload : false;
  }

  async addAttachmentById(attachmentId, params) {
    const tokenData = await this.getToken();
    const json = await methods.addAttachmentById(
      tokenData,
      attachmentId,
      params
    );
    return json.ok ? json.payload : false;
  }

  async confirmTaskById(taskId) {
    const tokenData = await this.getToken();
    const json = await methods.confirmTaskById(tokenData, taskId);

    return json.ok ? mapTask(json.payload) : false;
  }

  async completeTaskById(taskId) {
    const tokenData = await this.getToken();
    const json = await methods.completeTaskById(tokenData, taskId);
    return json.ok ? mapTask(json.payload) : false;
  }

  async incompleteTaskById(taskId) {
    const tokenData = await this.getToken();
    const json = await methods.incompleteTaskById(tokenData, taskId);
    return json.ok ? mapTask(json.payload) : false;
  }

  async moveTaskById(taskId, mode, ref) {
    const tokenData = await this.getToken();
    const json = await methods.moveTaskById(tokenData, taskId, mode, ref);
    return json.ok ? mapTask(json.payload) : false;
  }

  getTermsFilters(filters) {
    return methods.getTermsFilters(filters);
  }

  async getSqr(businessId, params) {
    const tokenData = await this.getToken();
    const json = await methods.getSqr(tokenData, businessId, params);

    if (json.ok) {
      return {
        pagination: {
          count: json.payload.pagination.count,
          page: json.payload.pagination.page,
          pageSize: json.payload.pagination.page_size
        },
        results: json.payload.results.map(result => mapSQRResults(result)),
        summary: json.payload.summary,
        totals: json.payload.totals
      };
    }

    return {};
  }

  async getNgram(businessId, params) {
    const tokenData = await this.getToken();
    const json = await methods.getNgram(tokenData, businessId, params);

    if (json.ok) {
      return {
        pagination: {
          count: json.payload.pagination.count,
          page: json.payload.pagination.page,
          pageSize: json.payload.pagination.page_size
        },
        results: json.payload.results.map(result => mapSQRResults(result)),
        summary: json.payload.summary,
        totals: json.payload.totals
      };
    }

    return undefined;
  }

  async getSqrStandard(businessId) {
    const tokenData = await this.getToken();
    const json = await methods.getSqrStandard(tokenData, businessId);
    return json.ok ? json.payload : undefined;
  }

  async getSqrScoreMetricPercents(businessId) {
    return this.fetch(apiEndpoints.sqr.scoreMetricPercents, {
      business_id: businessId
    });
  }

  async updateSQR(businessId, type, data, query) {
    const tokenData = await this.getToken();
    const json = await methods.updateSQR(
      tokenData,
      businessId,
      type,
      data,
      query || {}
    );

    if (json.ok) {
      return json.payload;
    }

    return {};
  }

  async handleNegativeKeywords(businessId, keywordId, request, q) {
    const tokenData = await this.getToken();
    return methods.handleNegativeKeywords(
      tokenData,
      businessId,
      keywordId,
      request,
      q
    );
  }

  async getAccounts(businessId, present, plain) {
    const tokenData = await this.getToken();
    const json = await methods.getAccounts(
      tokenData,
      businessId,
      present,
      plain
    );
    return json.ok ? json.payload.map(mapAccount) : [];
  }

  async getSupporterScores() {
    const tokenData = await this.getToken();
    const json = await methods.getSupporterScores(tokenData);
    return json.ok ? json.payload.map(mapSupporterScore) : [];
  }

  async handleSyncs(syncId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleSyncs(tokenData, syncId, request);
    // PLACEHOLDER FOR #98
    return json.ok ? null : {};
    // return json.ok ? json.payload : {};
  }

  async handleInvitations(inviteId, request) {
    const tokenData = await this.getToken();
    const json = await methods.handleInvitations(tokenData, inviteId, request);
    return json.ok ? json.payload : {};
  }

  async getMSTeamsChannel(id) {
    const tokenData = await this.getToken();
    const json = await methods.msTeams.chat.getInfo(tokenData, id);

    if (json.ok) {
      const { teams_channel_members: members, ...rest } = json.payload;

      return {
        ...rest,
        members: members
          // eslint-disable-next-line camelcase
          .map(({ user_id, ...userData }) => ({
            ...userData,
            id: user_id
          }))
          .filter(({ email }) => !!email)
      };
    }

    return null;
  }

  async getMSTeamsChannelHistory(id, pagination) {
    const tokenData = await this.getToken();
    const json = await methods.msTeams.chat.getHistory(
      tokenData,
      id,
      pagination
    );

    return json.ok ? json.payload : null;
  }

  async postMSTeamsChannelMessage(id, payload) {
    const tokenData = await this.getToken();
    const json = await methods.msTeams.chat.sendMessage(tokenData, id, payload);

    return json.ok ? json.payload : null;
  }

  async getStoreData(module, params) {
    if (!module) {
      return undefined;
    }

    const moduleParts = module.split("/");
    if (moduleParts[0] === "businesses" && moduleParts[1]) {
      const businessId = moduleParts[1];
      if (moduleParts[2]) {
        switch (moduleParts[2]) {
          case "sqr":
            if (!moduleParts[3]) {
              return this.getSqr(businessId, params);
            }
            if (moduleParts[3] === "score_metric_percents") {
              return this.getSqrScoreMetricPercents(businessId);
            }
            break;
          case "ngram":
            if (!moduleParts[3]) {
              return this.getNgram(businessId, params);
            }
            break;
          case "sqr_standard":
            if (!moduleParts[3]) {
              return this.getSqrStandard(businessId);
            }
            break;
          case "report":
            if (!moduleParts[3]) {
              return this.getBusinessReport(businessId, params);
            }
            break;
          case "accounts":
            if (moduleParts.length >= 5 && moduleParts[4] === "campaigns") {
              return this.getBusinessCampaignChoices(moduleParts[3], params);
            }
            break;
          case "budgets":
            if (moduleParts.length >= 4) {
              return this.getBusinessBudgets(moduleParts[1], moduleParts[3]);
            }
            break;
          case "negative_keywords":
            if (!moduleParts[3]) {
              return this.handleNegativeKeywords(businessId, null, params);
            }
            break;
          default:
            return undefined;
        }
      } else {
        // some methods here
      }
    } else if (moduleParts[0] === "tasks" && moduleParts[1]) {
      if (moduleParts[1] === "new") {
        // mapTask(await this.fetch({ url: '/tasks/create', method: 'POST' }, {}, { body: {} }));
        return undefined;
      }
      return this.getTaskById(params, moduleParts[1]);
    } else if (moduleParts[0] === "summaries" && moduleParts[1]) {
      return this.getSummaries(params, moduleParts[1]);
    } else if (moduleParts[0] === "score-settings" && moduleParts[1]) {
      return this.getScoreSettings(params, moduleParts[1]);
    } else if (moduleParts[0] === "accounts" && moduleParts[1]) {
      return this.getAccounts(moduleParts[1]);
    }

    switch (module) {
      case "businesses":
        return this.getBusinesses(params);
      case "businesses_all":
        return this.getBusinesses(params, true);
      case "users":
        return this.getUsers(params);
      case "summaries":
        return this.getSummaries(params);
      case "syncs":
        return null;
      case "tasks":
        return this.getTasks(params);
      case "supporter-scores":
        return this.getSupporterScores(params);
      case "saved_reports":
        return [];
      case "accounts":
        return this.getAccounts(
          params.q.business,
          params.q.present,
          params.q.plain
        );
      default:
        return undefined;
    }
  }
}

export default new ApiService();
