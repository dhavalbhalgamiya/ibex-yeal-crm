const getTermsFilters = (filters) => {
  let resultString = '';
  for (const filter in filters) {
    if ({}.hasOwnProperty.call(filters, filter)) {
      if (
        [
          'impressions',
          'clicks',
          'cpc',
          'ctr',
          'cost',
          'cpa',
          'conversions',
        ].indexOf(filter) > -1 &&
        filters[filter][1]
      ) {
        resultString = `${resultString}&${filter}__${filters[filter][0]}=${filters[filter][1]}`;
      } else if (filter === 'conversionValue' && filters[filter][1]) {
        resultString = `${resultString}&conversion_value__${filters[filter][0]}=${filters[filter][1]}`;
      } else if (filter === 'status') {
        resultString = `${resultString}&status=${filters[filter]}`;
      } else if (filter === 'service') {
        resultString = `${resultString}&service=${JSON.stringify(
          filters[filter]
        )}`;
      } else if (filter === 'termWordCount') {
        resultString = `${resultString}&term_word_count=${JSON.stringify(
          filters[filter]
        )}`;
      } else if (filter === 'googleAdsPresence' && filters[filter]) {
        resultString = `${resultString}&google_ads_presence=${filters[filter]}`;
      } else if (filter === 'bingAdsPresence' && filters[filter]) {
        resultString = `${resultString}&bing_ads_presence=${filters[filter]}`;
      } else if (filter === 'term' && filters[filter]) {
        resultString = `${resultString}&term=${filters[filter]}`;
      } else if (filter === 'calculated' && filters[filter]) {
        resultString = `${resultString}&calculated=${filters[filter]}`;
      } else if (filter === 'campaignNames' && filters[filter][0]) {
        resultString = `${resultString}&campaign_names=${JSON.stringify(
          filters[filter][0]
        )}`;
      } else {
      }
    }
  }
  return resultString;
};

export default getTermsFilters;
