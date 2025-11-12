const apiEndpoints = {
  auth: {
    create_token: {
      url: 'auth/create_token',
      method: 'POST',
    },
    validate_token: {
      url: 'auth/validate_token',
      method: 'GET',
    },
    check_email: {
      url: 'auth/check_email',
      method: 'GET',
    },
    sign_up: {
      url: 'auth/sign_up',
      method: 'POST',
    },
    sign_in: {
      url: 'auth/sign_in',
      method: 'POST',
    },
    restore: {
      url: 'auth/restore',
      method: 'POST',
    },
    log_out: {
      url: 'auth/log_out',
      method: 'POST',
    },
    microsoft_login: {
      url: 'microsoft_login',
      method: 'GET',
    },
  },
  users: {
    me: {
      url: 'users/me',
      method: 'GET',
    },
    fetch: {
      url: 'users',
      method: 'GET',
    },
    set_password: {
      url: 'users/set_password',
      method: 'POST',
    },
  },
  businesses: {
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
  },
  business: {
    add_attachment: {
      url: 'attachments/',
      method: 'POST',
    },
    delete_attachment: {
      url: 'attachments/',
      method: 'DELETE',
    },
  },
  groups: {
    fetch: {
      url: 'business_groups',
      method: 'GET',
    },
    create: {
      url: 'business_groups/create',
      method: 'POST',
    },
    update: {
      url: 'business_groups/businessGroupId/update',
      method: 'POST',
    },
  },
  campaigns: {
    fetch: {
      url: 'campaigns',
      method: 'GET',
    },
  },
  campaignGroups: {
    fetch: {
      url: 'campaign_groups/campaignGroupId',
      method: 'GET',
    },
    create: {
      url: 'campaign_groups/create',
      method: 'POST',
    },
    update: {
      url: 'campaign_groups/campaignGroupId/update',
      method: 'POST',
    },
    delete: {
      url: 'campaign_groups/campaignGroupId',
      method: 'DELETE',
    },
  },
  summaries: {
    fetch: {
      url: 'summaries',
      method: 'GET',
    },
  },
  tasks: {
    fetch: {
      url: 'tasks',
      method: 'GET',
    },
    markAsSeen: {
      url: 'tasks/taskId/mark_seen',
      method: 'POST',
    },
    fetchById: {
      url: 'tasks/taskId',
      method: 'GET',
    },
    create: {
      url: 'tasks/create',
      method: 'POST',
    },
    update: {
      url: 'tasks/taskId/update',
      method: 'POST',
    },
    delete: {
      url: 'tasks/taskId/delete',
      method: 'POST',
    },
    confirm: {
      url: 'tasks/taskId/confirm',
      method: 'POST',
    },
    complete: {
      url: 'tasks/taskId/complete',
      method: 'POST',
    },
    incomplete: {
      url: 'tasks/taskId/incomplete',
      method: 'POST',
    },
    move: {
      url: 'tasks/taskId/move',
      method: 'POST',
    },
    watchers: {
      url: 'tasks/taskId/watchers',
      method: 'POST',
    },
    comment: {
      url: 'tasks/taskId/comment',
      method: 'POST',
    },
    commentLike: {
      url: 'tasks/comments/commentId/like',
      method: 'POST',
    },
    comments: {
      url: 'tasks/comments/commentId',
      method: 'POST',
    },
    main: {
      url: 'tasks',
      method: 'GET',
    },
  },
  sqr: {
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
  },
  account: {
    fetch: {
      url: 'accounts',
      method: 'GET',
    },
    budgetMax: {
      url: 'accounts/accountId/budget_max',
      method: 'GET',
    },
  },
  scoreSettings: {
    fetch: {
      url: 'score_settings',
      method: 'GET',
    },
    main: {
      url: 'score_settings/settingId',
      method: 'GET',
    },
  },
  merchantInfo: {
    fetch: {
      url: 'reports/merchant_info',
      method: 'GET',
    },
    fetch: {
      url: 'reports/merchant_info/id',
      method: 'GET',
    },
  },
  supporterScores: {
    fetch: {
      url: 'supporter_scores',
      method: 'GET',
    },
  },
  syncs: {
    url: 'syncs/syncId',
    method: 'POST',
  },
  invitations: {
    url: 'invitations/inviteId',
    method: 'POST',
  },
  feed: {
    url: 'feed/feedId',
    method: 'POST',
  },
  saved_reports: {
    url: 'saved_reports/reportId',
    method: 'POST',
  },
  meeting_reports: {
    url: 'meeting_reports',
    method: 'POST',
  },
  attachments: {
    url: 'attachments/attachmentId',
    method: 'POST',
  },
  push_subscription: {
    url: 'push-subscription',
    method: 'POST',
  },
  negative_keywords: {
    url: 'businesses/businessId/negative_keywords/keywordId',
    method: 'POST',
  },
};

export default apiEndpoints;
