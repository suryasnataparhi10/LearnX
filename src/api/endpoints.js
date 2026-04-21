const endpoints = {
  REGISTER: "/register",
  LOGIN: "/login",
  LOGOUT: "/logout",
  REFRESH: "/refresh",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  CHANGE_PASSWORD: "/change-password",
  
  GET_ALL_USERS: "/",

  SEARCH_USERS: (query) => `/search?q=${query}`,

  GET_USER_BY_ID: (id) => `/${id}`,
  GET_MY_PROFILE: "/me",
  UPDATE_PROFILE: "/profile",
  TOGGLE_PROFILE: "/toggle-active",

  SEND_REQUEST: "/send",
  RESPOND_REQUEST: (id) => `/respond/${id}`,
  CANCEL_REQUEST: (id) => `/cancel/${id}`,
  COMPLETE_REQUEST: (id) => `/complete/${id}`,

  GET_SENT_REQUESTS: "/req/sent",
  GET_RECEIVED_REQUESTS: "/req/received",

  GET_NOTIFICATIONS: "/user/notifications",
  GET_NOTIFICATION_BY_ID: (id) => `/user/notifications/${id}`,
  MARK_NOTIFICATION_READ: (id) => `/user/notifications/${id}/read`,
  MARK_NOTIFICATION_UNREAD: (id) => `/user/notifications/${id}/unread`,
  MARK_ALL_NOTIFICATIONS_READ: "/user/notifications/mark-all-read",
  MARK_MULTIPLE_NOTIFICATIONS: "/user/notifications/mark-multiple",

};

export default endpoints;