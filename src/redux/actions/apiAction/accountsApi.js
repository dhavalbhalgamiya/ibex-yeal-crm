import apiService, { API_ROOT_URL } from '../../../api/apiService';
import { setAccounts } from '../../actions/accounts/accountsAction';
import { mapAccount } from '../../../api/apiService/mappers';
import * as methods from '../../../api/apiService/methods';

//to getAccounts
export const getAccounts = (businessId, present, plain) => {
  return async (dispatch, store) => {
    const tokenData = await apiService.getToken();
    const json = await methods.getAccounts(
      tokenData,
      businessId,
      present,
      plain
    );
    dispatch(setAccounts(json.payload));
    return json.ok ? json.payload.map(mapAccount) : [];
  };
};
