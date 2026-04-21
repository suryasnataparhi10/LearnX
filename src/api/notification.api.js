import api from "./axios";
import endpoints from "./endpoints";

// get all
export const getNotifications = () => {
  return api.get(endpoints.GET_NOTIFICATIONS);
};

export const getNotificationById = (id) => {
  return api.get(endpoints.GET_NOTIFICATION_BY_ID(id));
};

// single read
export const markNotificationRead = (id) => {
  return api.patch(endpoints.MARK_NOTIFICATION_READ(id));
};

// 🔁 single unread
export const markNotificationUnread = (id) => {
  return api.patch(endpoints.MARK_NOTIFICATION_UNREAD(id));
};

// 📦 mark all
export const markAllNotificationsRead = () => {
  return api.patch(endpoints.MARK_ALL_NOTIFICATIONS_READ);
};

// 🔄 multiple
export const markMultipleNotifications = (ids, isRead) => {
  return api.patch(endpoints.MARK_MULTIPLE_NOTIFICATIONS, {
    ids,
    isRead,
  });
};