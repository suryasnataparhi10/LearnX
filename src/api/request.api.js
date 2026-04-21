import api from "./axios";
import endpoints from "./endpoints";

// ✅ Send request
export const sendRequest = (data) => {
  return api.post(endpoints.SEND_REQUEST, data);
};

// ✅ Respond (accept / reject / counter / teach-only)
export const respondRequest = (id, data) => {
  return api.patch(endpoints.RESPOND_REQUEST(id), data);
};

// ✅ Get sent
export const getSentRequests = () => {
  return api.get(endpoints.GET_SENT_REQUESTS);
};

// ✅ Get received
export const getReceivedRequests = () => {
  return api.get(endpoints.GET_RECEIVED_REQUESTS);
};

// ✅ Cancel
export const cancelRequest = (id) => {
  return api.patch(endpoints.CANCEL_REQUEST(id));
};

// ✅ Complete
export const completeRequest = (id) => {
  return api.put(endpoints.COMPLETE_REQUEST(id));
};