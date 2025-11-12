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
