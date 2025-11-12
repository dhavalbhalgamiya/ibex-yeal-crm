import { snakeCase } from 'lodash';

const getBusinessNewParams = (params) => {
  const newParams = {};
  const newAccounts = [];

  const getSourceNumber = (source) => {
    const sources = [null, 'adwords', 'bing', 'facebook', 'shopify', 'analytics', 'merchant'];
    return sources[source];
  };
  // eslint-disable-next-line guard-for-in
  for (const param in params) {
    if ({}.hasOwnProperty.call(params, param)) {
      switch (param) {
        case 'lead':
          newParams.leader = params.lead;
          break;
        case 'isDashboardHidden':
          newParams.status = params.isDashboardHidden ? 'inactive' : 'active';
          break;
        case 'logo':
          newParams.image = params.logo;
          break;
        case 'squareLogo':
          newParams.image_small = params.squareLogo;
          break;
        case 'accounts':
          for (const account of params.accounts) {
            account.type = getSourceNumber(account.source);
            newAccounts.push(account);
          }
          newParams.accounts = newAccounts;
          break;
        default:
          newParams[snakeCase(param)] = params[param];
      }
    }
  }
  return newParams;
};

export default getBusinessNewParams;
