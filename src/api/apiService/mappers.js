// /* eslint-disable camelcase */
// /* eslint-disable no-underscore-dangle */
// // eslint-disable-next-line import/no-cycle
import { API_ROOT_IP } from './apiUtils';
import moment from 'moment';

const Mapper = (maps, getv, setv, name) => ({
  name,
  get(val) {
    const index = maps.indexOf(val);
    // console.debug(name || '', 'get', val, index);
    return index === -1 ? getv : index;
  },
  set(val) {
    // console.debug(name || '', 'set', val);
    return maps[val] || setv;
  },
});

const ChannelMapper = Mapper(
  [
    'unknown', // 0
    'unknown',
    'search',
    'display',
    'shopping',
    'hotel',
    'video',
    'multi_channel_hidden',
    'express',
  ],
  null,
  null,
  'Channel'
);

const GoalMapper = Mapper(
  ['cost_per_lead', 'cost_per_sale', 'value_over_spend'],
  0,
  'default',
  'Goal'
);

const SourceMapper = Mapper(
  [
    'unknown', // 0
    'adwords',
    'bing',
    'facebook',
    'shopify',
    'analytics',
    'merchant',
  ],
  0,
  'adwords',
  'Source'
);

const mapRole = (roleId) => {
  switch (roleId) {
    case 'admin':
      return {
        id: 1,
        value: 'Administrator',
      };
    case 'client':
      return {
        id: 2,
        value: 'Client',
      };
    default:
      return {
        id: 3,
        value: 'Manager',
      };
  }
};

export const mapUser = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    id: data._id,
    firstName: data.first_name || '',
    lastName: data.last_name || '',
    username: data.email || '',
    email: data.email || '',
    isActive: data.status === 'active',
    role: mapRole(data.role),
    avatar: {
      fullSize: data.image ? `${API_ROOT_IP}/media/${data.image}` : '',
      smallSquareCrop:
        data.image_small || data.image
          ? `${API_ROOT_IP}/media/${data.image_small || data.image}`
          : '',
    },
    teamsUserId: data?.teams_user_id || null,
  };
  return mappedData;
};

const reducer = (accumulator, currentValue) => accumulator + currentValue;

const getChildMetric = (subs, key, metric) => {
  if (!subs || subs.length === 0) {
    return 0;
  }

  const subdata = subs.map((s) => {
    if (!s[metric][key]) {
      return 0;
    }
    return s[metric][key];
  });

  const sum = subdata.reduce(reducer);
  return sum;
};

const getChildBudgetSummary = (subs) => {
  if (!subs.length) {
    return 0;
  }

  const subdata = subs.map((s) => {
    if (!s.budget) {
      return 0;
    }
    return s.budget.budget;
  });

  const sum = subdata.reduce(reducer);
  return sum;
};

const mapMetrics = (metric, data, isGroup = false) => ({
  results: !isGroup ? data[metric].results : undefined,
  spend:
    data[metric].spend_total > 0
      ? data[metric].spend_total
      : getChildMetric(data.sub_summaries, 'spend_total', metric),
  spendToday:
    data[metric].spend > 0
      ? data[metric].spend
      : getChildMetric(data.sub_summaries, 'spend', metric),
  plannedSpend: data[metric].planned_spend
    ? data[metric].planned_spend
    : getChildMetric(data.sub_summaries, 'planned_spend', metric),
  ratio: !isGroup ? data[metric].ratio : undefined,
  pace: data[metric].pace,
  // eslint-disable-next-line no-nested-ternary
  goalType: !isGroup
    ? data.budget
      ? GoalMapper.get(data.budget.goal_type)
      : 0
    : undefined,
  // eslint-disable-next-line no-nested-ternary
  goal: !isGroup ? (data.budget ? data.budget.goal_value : 0) : undefined,
  setupProgress: data[metric].setup_progress,
  overdueTaskCount: data[metric].overdue_task_count,
  sqrProgress: data[metric].sqr_progress,
  adExtensionsProgress: data[metric].ad_extensions_progress,
});

const mapBusinessSummary = (data) => {
  if (!data) {
    return undefined;
  }

  const mappedData = {
    host: data.model._id,
    modelName: 'Business',
    monthBudget:
      data.budget && data.budget.budget > 0
        ? data.budget.budget
        : getChildBudgetSummary(data.sub_summaries),
    budgetId: data.budget ? data.budget._id : null, // TODO CHECK FOR CHILDREN CASE
    synchronizedAt: data.model.summary_synchronized_at,
    warning: data.warning ? data.warning : null,
    waitingForClient: data.waiting_for_client
      ? data.waiting_for_client
      : undefined,
    overspendWarning: data.overspent_warning
      ? data.overspent_warning
      : undefined,
    // eslint-disable-next-line no-use-before-define
    childSummaries: data.sub_summaries
      ? data.sub_summaries.map(mapTypedSummary)
      : [],
    taskCount: data.task_count,
    scoreDetails: mapMetrics('metrics', data),
    previousScoreDetails: mapMetrics('metrics_yesterday', data),
    budgetConfirmedAt: data.budget ? data.budget.budget_confirmed_at : null,
    budgetConfirmedBy: data.budget ? data.budget.budget_confirmed_by : null,
    goalConfirmedAt: data.budget ? data.budget.goal_confirmed_at : null,
    monthly: data.budget ? data.budget.is_monthly : false,

    score: data.metrics.score,
  };

  return mappedData;
};

const mapBusinessGroupSummary = (data) => {
  if (!data) {
    return undefined;
  }

  const mappedData = {
    // eslint-disable-next-line
    host: data.model._id,
    modelName: 'BusinessGroup',
    monthBudget: data.budget && data.budget.budget > 0 ? data.budget.budget : 0,
    // eslint-disable-next-line
    childSummaries: data.sub_summaries
      ? data.sub_summaries.map(mapTypedSummary)
      : [],
    scoreDetails: mapMetrics('metrics', data, true),
    previousScoreDetails: mapMetrics('metrics_yesterday', data, true),
    score: data.metrics.score,
  };

  return mappedData;
};

const mapConfiguration = (data) => {
  const mappedData = {
    ...data.configuration,
    accountId: data.configuration.accountId || data.external_id,
    googleAdsUrl:
      data.configuration.googleAdsUrl || data.configuration.google_ads_url,
    externalId: data.external_id,
  };
  if (mappedData.googleAdsUrl) {
    mappedData.ocid = new URL(mappedData.googleAdsUrl).searchParams.get('ocid');
  }
  return mappedData;
};

const mapAccountSummary = (data) => ({
  modelName: data.model_type.charAt(0).toUpperCase() + data.model_type.slice(1),
  monthBudget: data.budget ? data.budget.budget : 0,
  // eslint-disable-next-line
  budgetId: data.budget ? data.budget._id : null,
  synchronizedAt: data.model.updated_at,
  warning: data.warning ? data.warning : null,
  waitingForClient: data.waiting_for_client
    ? data.waiting_for_client
    : undefined,
  overspendWarning: data.overspent_warning ? data.overspent_warning : undefined,
  score: data.metrics.score,
  // eslint-disable-next-line
  host: data.model._id,
  name: data.model.name,
  source: SourceMapper.get(data.model.type), // data.model.type,
  accountId: data.model.external_id,
  configuration: mapConfiguration(data.model),
  present: true,
  // eslint-disable-next-line
  childSummaries: data.sub_summaries
    ? data.sub_summaries.map(mapTypedSummary)
    : [],
  scoreDetails: mapMetrics('metrics', data),
  previousScoreDetails: mapMetrics('metrics_yesterday', data),
});

// Campaigns
export const mapCampaign = (data) => ({
  // eslint-disable-next-line
  id: data._id,
  name: data.name || 'General campaign',
  group: data.group || null,
  channelType: ChannelMapper.get(data.adwords_channel_type),
  extensions: data.extensions,
  disabledExtensions: data.disabled_extensions,
  campaignId: data.external_id || 'null',
  adProblems: data.ad_problems,
  responsiveSearchProblems: data.responsive_search_problems,
});

export const mapCampaignRevert = (data) => ({
  _id: data.id,
  name: data.name,
  group: data.group,
  adwords_channel_type: ChannelMapper.set(data.channelType),
  extensions: data.extensions,
  disabled_extensions: data.disabledExtensions,
  external_id: data.campaignId === 'null' ? null : data.campaignId,
  ad_problems: data.adProblems,
  responsive_search_problems: data.responsiveSearchProblems,
});

// Campaign Groups
const mapCampaignGroup = (data) => ({
  id: data._id,
  name: data.name,
});

const mapCampaignGroupSummary = (data) => {
  const d = {
    modelName: 'CampaignGroup',
    host: data.model._id,
    name: data.model.name,
    monthBudget: data.budget ? data.budget.budget : 0,
    budgetId: data.budget ? data.budget._id : null,
    isReadonly: true,
    score: data.metrics.score,
    scoreDetails: mapMetrics('metrics', data),
    previousScoreDetails: mapMetrics('metrics_yesterday', data),
    // campaigns: data.campaigns.map((campaign) => mapCampaign(campaign)),
  };
  return d;
};

const getWeekdayFactors = (data) => {
  if (!data) return null;
  if (!data.weekday_factors) return null;
  if (data.weekday_factors.length === 0) return null;
  return data.weekday_factors;
};

export const mapCampaignGroupSettings = (data) => {
  const d = {
    id: data._id,
    name: data.name,
    budgetMax: data.budget_max,
    channel: data.channel,
    monthly: data.budget ? data.budget.is_monthly : null,
    since: data.budget ? data.budget.since : null,
    until: data.budget ? data.budget.until : null,
    budget: data.budget ? data.budget.budget : null,
    waitingForClient: data.waiting_for_client,
    goalType: GoalMapper.get(data.budget ? data.budget.goal_type : null),
    goal: data.budget ? data.budget.goal_value : null,
    showWeekdayFactors: !!getWeekdayFactors(data),
    weekdayFactors: getWeekdayFactors(data),
    campaigns: data.campaigns.map((campaign) => mapCampaign(campaign)),
    changeAccountBudget: data.change_account_budget,
  };
  return d;
};

export const mapCampaignGroupSettingsRevert = (data) => {
  const d = {
    _id: data.id,
    name: data.name,
    budget_max: data.budgetMax,
    channel: data.channel,
    budget: {
      budget: data.budget,
      since: data.since,
      until: data.until,
      goal_type: GoalMapper.set(data.goalType),
      goal_value: data.goal,
      weekday_factors: data.computedWeekdayFactors,
      is_monthly: data.monthly,
    },
    waiting_for_client: data.waitingForClient,
    campaigns: data.campaigns.map((campaign) => mapCampaignRevert(campaign)),
    change_account_budget: data.changeAccountBudget,
  };
  return d;
};

const mapBudgetAccountBudgetCampaignGroups = (data) => {
  const mappedData = {
    id: data._id,
    name: data.model.name,
    budget: data.budget,
    goalType: GoalMapper.get(data.goal_type),
    goal: data.goal_value ? data.goal_value : 0,
    monthly: data.is_monthly,
    since: data.since,
    until: data.until,
    showWeekdayFactors: !!getWeekdayFactors(data),
    weekdayFactors: getWeekdayFactors(data),
    dailyFactors: data.daily_factors,
    spend: null,
    waitingForClient: data.model.waiting_for_client,
    channel: 2, // idgaf for what this field
  };

  return mappedData;
};

const mapBudgetAccountBudgetCampaignGroupsRevert = (data) => {
  const mappedData = {
    _id: data.id,
    model: {
      name: data.name,
      waiting_for_client: data.waitingForClient,
    },
    budget: data.budget,
    goal_type: GoalMapper.set(data.goalType),
    goal_value: data.goal,
    is_monthly: data.monthly,
    since: data.since,
    until: data.until,
    weekday_factors: data.computedWeekdayFactors,
    daily_factors: data.dailyFactors,
  };

  return mappedData;
};
export const mapTypedSummary = (data) => {
  if (!data) {
    return undefined;
  }

  // eslint-disable-next-line
  const { model_type } = data;
  // eslint-disable-next-line
  switch (model_type) {
    case 'business':
      return mapBusinessSummary(data);
    case 'business_group':
      return mapBusinessGroupSummary(data);
    case 'account':
      return mapAccountSummary(data);
    case 'campaign_group':
      return mapCampaignGroupSummary(data);
    default:
      return {};
  }
};

export const mapGroup = (data) => {
  if (!data) {
    return {};
  }

  const mappedData = {
    id: data._id,
    name: data.name,
    logo: {
      fullSize: data.image ? `${API_ROOT_IP}/media/${data.image}` : '',
      smallSquareCrop: data.image_small
        ? `${API_ROOT_IP}/media/${data.image_small}`
        : '',
    },
    isDashboardHidden: data.status !== 'active',
  };

  return mappedData;
};

export const mapBusiness = (data) => {
  if (!data) {
    return {};
  }

  const mapAttachmentsGroup = (item) => ({
    id: item._id,
    name: item?.metadata?.name || item?.metadata?.id,
    category: item?.metadata?.category,
    link: item.link,
    createdAt: item?.created_at,
  });

  const mappedData = {
    id: data._id,
    name: data.name,
    logo: {
      fullSize: data.image ? `${API_ROOT_IP}/media/${data.image}` : '',
      smallSquareCrop: data.image_small
        ? `${API_ROOT_IP}/media/${data.image_small}`
        : '',
    },
    squareLogo: {
      fullSize: data.image ? `${API_ROOT_IP}/media/${data.image}` : '',
      smallSquareCrop: data.image_small
        ? `${API_ROOT_IP}/media/${data.image_small}`
        : '',
    },
    group: data.group,
    lead: data.leader,
    supporters: data.supporters,
    primarySupporter: data.primary_supporter,
    type: data.type, // ?
    firstName: data.first_name,
    lastName: data.last_name,
    phone: data.phone,
    mobilePhone: data.mobile_phone,
    marketingStartDate: data.marketing_start_date,
    title: data.title,
    email: data.email,

    country: data.country,
    addressLine: data.address_line,
    addressLine2: data.address_line_2,
    city: data.city,
    state: data.state,
    zipCode: data.zip_code,

    siteUrl: data.site_url,
    setupTask: data.setup_task,
    excludeGroupsFromScore: data.exclude_groups_from_score,
    sqrScore: data.sqr_score || 0,
    isDashboardHidden: data.status !== 'active',
    attachments: data?.attachments?.length
      ? data.attachments.map((attachments) => mapAttachmentsGroup(attachments))
      : [],

    teamsChannelId: data?.teams_channel_id || null,
    chatUrl: data?.chat_url || null,
  };

  return mappedData;
};

export const mapSQRResults = (data) => {
  if (!data) {
    return {};
  }

  const mappedData = {
    bingAdsPresence: data.aggr_bing_ads_presence,
    clicks: data.clicks,
    conversionValue: data.conversion_value,
    conversions: data.conversions,
    cost: data.cost,
    cpa: data.cpa,
    cpc: data.cpc,
    ctr: data.ctr,
    googleAdsPresence: data.aggr_google_ads_presence,
    impressions: data.impressions,
    modified: data.modified,
    modifiedBy: data.modified_by,
    negativeKeyword: data.negative_keyword,
    negativeMatchType: data.aggr_negative_match_type,
    status: data.status,
    term: data.term,
  };

  return mappedData;
};

export const mapAccount = (data) => {
  if (!data) {
    return {};
  }

  const mappedData = {
    // eslint-disable-next-line
    id: data._id,
    name: data.name,
    accountId: data.external_id,
    source: SourceMapper.get(data.type),
    configuration: mapConfiguration(data),
    campaignGroups: data.campaign_groups
      ? data.campaign_groups.map((campingGroup) =>
          mapCampaignGroup(campingGroup)
        )
      : [],
    campaigns: data.campaigns
      ? data.campaigns.map((campaign) => mapCampaign(campaign))
      : [],
    // eslint-disable-next-line
    business:
      data.business && data.business._id ? mapBusiness(data.business) : null,
    budgetMax: data.budget_max ? data.budget_max : 0,
  };

  return mappedData;
};

const mapTaskWatchings = (data) => ({
  archivedAt: data.archived_at,
  seen: data.is_seen,
  user: data.user,
});

export const mapAttachments = (data) => ({
  // eslint-disable-next-line no-underscore-dangle
  id: data._id,
  createdAt: data.created_at,
  link: data.link,
  name: data?.metadata?.name || '',
  category: data?.metadata?.category || '',
});

export const mapTaskHistory = (data) => ({
  // eslint-disable-next-line
  id: data._id,
  comment: data.comment || '',
  created: data.created_at,
  modified: data.updated_at,
  createdBy: typeof data.created_by === 'string' ? data.created_by : null,
  likes: data.likes,
  attachments: [],
  changes: data.changes,
});

const mapTaskStatuses = (status) => {
  switch (status) {
    case 'idea':
      return 0;
    case 'incomplete':
      return 1;
    case 'complete':
      return 2;
    case 'not_relevant':
      return 3;
    default:
      return 0;
  }
};

export const mapTask = (data) => {
  if (!data) {
    return {};
  }

  const mappedData = {
    // eslint-disable-next-line
    id: data._id,
    template: data.is_template || false,
    templateAssignee: data.template_assignee,
    note: data.is_note || null,
    parent: data.parent || null,
    business: data.business || null,
    assignee: data.assignee || null,
    assigner: data.assigner || null, // set this field later
    waitingOn: data.waiting_on || null,
    waitingSince: data.waiting_since || null,
    getBack: data.get_back_at ? moment.utc(data.get_back_at) : null,
    dueDate: data.due_date || null,
    priority: data.priority,
    text: data.text || '',
    repeat: data.repeat
      ? {
          id: data.repeat?._id,
          end: data?.repeat?.end,
          endMode: data?.repeat?.end_mode,
          mode: data?.repeat?.mode,
          monthDay: data?.repeat?.month_day,
          occurances: data?.repeat?.occurances,
          repeatEvery: data?.repeat?.repeat_every,
          start: data?.repeat?.start,
          weekdays: data?.repeat?.weekdays,
        }
      : null,
    status: mapTaskStatuses(data.status),
    doneAt: data.completed_at || null,
    accountSetup: data.is_account_setup || null,
    created: data.created_at || null,
    createdBy: data.created_by || null,
    owner: data.owner || null,
    modified: data.updated_at || null,
    order: data.order ? data.order : 0,
    progress: data.progress || null,
    needToConfirm: data.need_to_confirm || null,
    parentProgressPercent: data.parent_progress_percent || null,
    meetingReports: [], // set this field later
    commentCount: null, // set this field later
    watchings: data.watchings
      ? data.watchings.map((item) => mapTaskWatchings(item))
      : [],
    subtasks: data.subtasks ? data.subtasks.map(mapTask) : [],
    subtasksCount: data.subtasks_count || null,
    history: data.history
      ? data.history.map((item) => mapTaskHistory(item))
      : [],
    attachments:
      Array.isArray(data.attachments) && data.attachments.length > 0
        ? data.attachments.map(mapAttachments)
        : null,
    autoConfirm: data.auto_confirm,
    isSubtask: !!data.parent,
  };

  return mappedData;
};

export const mapScoreSettings = (data) => {
  if (!data) {
    return {};
  }

  const mappedData = {
    // eslint-disable-next-line
    id: data._id,
    since: data.since,
    spendSuccess: data.spend_success,
    spendWarning: data.spend_warning,
    spendDanger: data.spend_danger,
    spendNoneSet: data.spend_none_set,
    spendYesterdaySuccess: data.spend_yesterday_success, // ?
    spendYesterdayWarning: data.spend_yesterday_warning,
    spendYesterdayDanger: data.spend_yesterday_danger,
    ratioSuccess: data.ratio_success,
    ratioWarning: data.ratio_warning,
    ratioDanger: data.ratio_danger,
    ratioNoneSet: data.ratio_none_set,
    setup: data.setup,
    tasks: data.tasks,
    overdueTask: data.overdue_task, // set this field later
    sqr: data.sqr,
    adExtensions: data.ad_extensions,
  };

  return mappedData;
};

export const mapSupporterScore = (data) => {
  if (!data) {
    return {};
  }

  return {
    user: data.user_id,
    score: data.score || 0,
  };
};

const mapReportMetrics = (data) => {
  const mappedData = {};

  for (const metric in data) {
    if ({}.hasOwnProperty.call(data, metric)) {
      mappedData[metric] = {
        spend: data[metric].spend,
        clicks: data[metric].clicks,
        conversions: data[metric].conversions,
        leads: data[metric].leads,
        sales: data[metric].sales,
        conversionValue: data[metric].conversion_value,
      };
    }
  }

  return mappedData;
};

export const mapReport = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    account: data.account_id,
    groupName: data.group_name,
    metrics: mapReportMetrics(data.metrics),
  };
  return mappedData;
};

const mapBudgetAccountBudget = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    id: data._id,
    source: SourceMapper.get(data.model.type),
    campaignGroups: data.campaign_groups.map((campaignGroup) =>
      mapBudgetAccountBudgetCampaignGroups(campaignGroup)
    ),
    name: data.model.name,
    budget: data.budget,
    goalType: GoalMapper.get(data.goal_type),
    goal: data.goal_value ? data.goal_value : 0,
    monthly: data.is_monthly,
    since: data.since,
    until: data.until,
    showWeekdayFactors: !!getWeekdayFactors(data),
    weekdayFactors: getWeekdayFactors(data),
    dailyFactors: data.daily_factors,
    spend: null,
    unallocatedCampaigns: data.unallocated_campaigns,
    model: data.model,
  };
  return mappedData;
};

const mapBudgetAccountBudgetRevert = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    _id: data.id,
    campaign_groups: data.campaignGroups.map((campaignGroup) =>
      mapBudgetAccountBudgetCampaignGroupsRevert(campaignGroup)
    ),
    model: {
      name: data.name,
      type: SourceMapper.set(data.source),
      ...(data.model || {}),
    },
    budget: data.budget,
    goal_type: GoalMapper.set(data.goalType),
    goal_value: data.goal,
    is_monthly: data.monthly,
    since: data.since,
    until: data.until,
    weekday_factors: data.computedWeekdayFactors,
    daily_factors: data.dailyFactors,
  };
  return mappedData;
};

export const mapBudget = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    budget: data.budget,
    goalType: GoalMapper.get(data.goal_type),
    goal: data.goal_value ? data.goal_value : 0,
    monthly: data.is_monthly,
    since: data.since,
    until: data.until,
    showWeekdayFactors: !!getWeekdayFactors(data),
    weekdayFactors: getWeekdayFactors(data),
    dailyFactors: data.daily_factors,
    spend: null,
    accounts: data.accounts.map((account) => mapBudgetAccountBudget(account)),
  };
  return mappedData;
};

export const mapRevertBudget = (data) => {
  const mappedData = {
    // eslint-disable-next-line
    budget: data.budget,
    goal_type: GoalMapper.set(data.goalType),
    goal_value: data.goal,
    is_monthly: data.monthly,
    since: data.since,
    until: data.until,
    weekday_factors: data.computedWeekdayFactors,
    daily_factors: data.dailyFactors,
    spend: null,
    accounts: data.accounts.map((account) =>
      mapBudgetAccountBudgetRevert(account)
    ),
  };
  return mappedData;
};
