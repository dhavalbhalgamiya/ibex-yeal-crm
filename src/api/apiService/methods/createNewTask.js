/* eslint-disable */
import { snakeCase } from 'lodash';
import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const createNewTask = async (tokenData, items) => {
  const newParams = {};
  // eslint-disable-next-line guard-for-in
  for (const item in items) {
    if ({}.hasOwnProperty.call(items, item)) {
      switch (item) {
        case 'template':
          newParams.is_template = items.template || false;
          break;
        case 'note':
          newParams.is_note = items.note;
          break;
        case 'getBack':
          newParams.get_back_at = items.getBack;
          break;
        case 'repeat_id':
          newParams.repeat_id = {
            end: items?.repeat_id?.end,
            mode: items?.repeat_id?.mode,
            occurances: items?.repeat_id?.occurances,
            start: items?.repeat_id?.start,
            weekdays: items?.repeat_id?.weekdays,
            ...(items?.repeat_id?.endMode
              && { end_mode: ['forever', 'end_date', 'occurances'].indexOf(items.repeat_id.endMode) }),
            ...(items?.repeat_id?.monthDay && { month_day: items.repeat_id.monthDay }),
            ...(items?.repeat_id?.repeatEvery && { repeat_every: items.repeat_id.repeatEvery }),
            ...(items?.repeat_id?.mode != null && { mode: ['disabled', 'weekly', 'monthly'].indexOf(items.repeat_id.mode) }),
          };
          break;
        case 'doneAt':
          newParams.completed_at = items.doneAt;
          break;
        case 'accountSetup':
          newParams.is_account_setup = items.accountSetup;
          break;
        case 'status':
          switch (items.status) {
            case 0:
              newParams.status = 'idea';
              break;
            case 1:
              newParams.status = 'incomplete';
              break;
            case 2:
              newParams.status = 'complete';
              break;
            case 3:
              newParams.status = 'not_relevant';
              break;
            default:
              newParams.status = 'all';
              break;
          }
          break;
        case 'priority':
          if (typeof items.priority === 'number') {
            switch (items.priority) {
              case 0:
                newParams.priority = 'low';
                break;
              case 2:
                newParams.priority = 'high';
                break;
              default:
                newParams.priority = 'medium';
            }
          } else {
            newParams.priority = items.priority;
          }
          break;
        default:
          newParams[snakeCase(item)] = items[item];
      }
    }
  }

  const body = JSON.stringify(newParams);
  const { url, method } = apiEndpoints.tasks.create;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default createNewTask;
