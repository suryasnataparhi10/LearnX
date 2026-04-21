import api from "./axios";
import endpoints from "./endpoints";


// ✅ Get all users
export const getAllUsers = () => {
  return api.get(endpoints.GET_ALL_USERS);
};

// ✅ Get user by ID
export const getUserById = (id) => {
  return api.get(endpoints.GET_USER_BY_ID(id));
};

export const searchUsers = (query) => {
  return api.get(endpoints.SEARCH_USERS(query));
};

// ✅ Get my profile
export const getMyProfile = () => {
  return api.get(endpoints.GET_MY_PROFILE);
};


export const updateProfile = (formData) => {
  return api.put(endpoints.UPDATE_PROFILE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};


export const toggleActive = () => {
  return api.patch(endpoints.TOGGLE_PROFILE);
};