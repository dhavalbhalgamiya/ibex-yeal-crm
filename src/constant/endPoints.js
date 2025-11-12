//auth
export const CREATE_TOKEN = 'auth/create_token';
export const VALIDATE_TOKEN = 'auth/validate_token';
export const CHECK_EMAIL = 'auth/check_email';
export const MICROSOFT_LOGIN = 'microsoft_login';
export const LOG_OUT = 'auth/log_out';
export const RESTORE = 'auth/restore';
export const SIGN_IN = 'auth/sign_in';
export const SIGN_UP = 'auth/sign_up';

//users
export const ME = 'users/me';
export const USERS = 'users';
export const SET_PASSWORD = 'users/set_password';

//business
export const BUSINESSESURL = 'businesses';
export const BUSINESS_GROUP = 'business_groups';

//settings
export const UPDATE_SETTINGS = 'businesses/:id/update';

//syncs
export const SYNCS = 'syncs';

//accounts
export const ACCOUNTS = 'accounts';

//file
export const BUSINESS_ATTACHMENT = 'attachments/business';
export const ATTACHMENT = 'attachments';

//SQR
export const SQR = {
  fetch: {
    url: 'terms',
    method: 'GET',
  },
  update: {
    url: 'terms/update',
    method: 'POST',
  },
  sqrStandard: {
    url: 'reports/sqr_standard',
    method: 'GET',
  },
  scoreMetricPercents: {
    url: 'reports/score_metric_percents',
    method: 'GET',
  },
};
export const SYNC = {
  url: 'syncs/syncId',
  method: 'POST',
};
export const NEGATIVE_KEYWORDS = {
  url: 'businesses/businessId/negative_keywords/keywordId',
  method: 'POST',
};
export const BUSINESSES = {
  fetch: {
    url: 'businesses',
    method: 'GET',
  },
  create: {
    url: 'businesses/create',
    method: 'POST',
  },
  onboardingGet: {
    url: 'businesses/businessId/onboarding',
    method: 'GET',
  },
  onboardingSet: {
    url: 'businesses/businessId/onboarding',
    method: 'POST',
  },
  update: {
    url: 'businesses/businessId/update',
    method: 'POST',
  },
  report: {
    url: 'reports/report',
    method: 'GET',
  },
  adwordsAndDeviceReport: {
    url: 'reports/reportType',
    method: 'GET',
  },
  confirmBudget: {
    url: 'budgets/budgetId/confirm_document',
    method: 'POST',
  },
  campaigns: {
    url: 'businesses/businessId/accounts/accountId/campaigns/campaignId',
    method: 'GET',
  },
  extensions: {
    url: 'campaigns/campaignId/disabled_extensions',
    method: 'PUT',
  },
  handleCampaignGroup: {
    url:
      'businesses/businessId/accounts/accountId/campaign_groups/campaignGroupId',
    method: 'PUT',
  },
  budgets: {
    get: {
      url: 'businesses/businessId/budgets/month',
      method: 'GET',
    },
    update: {
      url: 'businesses/businessId/budgets/month',
      method: 'POST',
    },
  },
  accounts: {
    url: 'businesses/businessId/accounts/accountId',
    method: 'POST',
  },
  sqr_standard: {
    url: 'businesses/businessId/sqr_standard',
    method: 'POST',
  },
  main: {
    url: 'businesses/businessId/partName',
    method: 'POST',
  },
  chat: {
    url: 'businesses/businessId/chat',
    method: 'GET',
  },
  chatHistory: {
    url: 'businesses/businessId/chat/history',
    method: 'GET',
  },
  sendMessage: {
    url: 'businesses/businessId/chat/send_message',
    method: 'POST',
  },
};
