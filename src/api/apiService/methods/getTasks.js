/* eslint-disable max-len */
import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';
import revertTaskStatuses from './revertTaskStatuses';

const getTasks = async (tokenData, params = {}) => {
  const {
    page,
    business,
    dueDate,
    groupBy,
    setup,
    status,
    type,
    assignee,
    exact,
    filter,
    priority,
    // accountSetup,
    template,
    waitingOn,
    q,
    orderBy,
    subtasks,
} = params.q;

  const { url, method } = apiEndpoints.tasks.fetch;
  const newStatus = revertTaskStatuses(+status);
  const filters = Array.isArray(filter) ? filter : [filter].filter(Boolean);

  const paramsQuery = `${`&page=${page || 1}&business=${business || ''}&due_date=${dueDate || ''}`
    + `&exact=${exact || ''}&priority=${priority || ''}&setup=${setup}&status=${newStatus}&assignee=${assignee || ''}`
    + `&waiting_on=${waitingOn || ''}`}${
     subtasks ? `&subtasks_mode=${subtasks === 'compact' ? 'count' : 'populate'}` : ''
     }&group_by=${groupBy || ''}&order_by=${JSON.stringify(orderBy ? [orderBy] : [])}&type=${type || ''}&filters=${JSON.stringify(filters)}`
    + `&template=${template || false}&q=${q || ''}`;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}${paramsQuery}`;
  const { json } = await apiCall(path, { method, ...params });

  return json;
};

export default getTasks;
