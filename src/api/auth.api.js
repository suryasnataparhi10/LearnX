import api from "./axios";
import endpoints from "./endpoints";

export const loginUser = (data) => {
  return api.post(endpoints.LOGIN, data);
};

export const registerUser = (data) => {
  return api.post(endpoints.REGISTER, data);
};

export const refreshToken = (token) => {
  return api.post(endpoints.REFRESH, { token });
};

export const forgotPassword = (data) => {
  return api.post(endpoints.FORGOT_PASSWORD, data);
};

export const resetPassword = (token, data) => {
  return api.post(`${endpoints.RESET_PASSWORD}/${token}`, data);
};

export const changePassword = (data) => {
  return api.post(endpoints.CHANGE_PASSWORD, data);
};