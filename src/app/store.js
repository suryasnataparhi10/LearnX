import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import userReducer from "../features/auth/userSlice";
import requestReducer from '../features/auth/requestSlice';
import notificationReducer from "../features/auth/notificationSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    requests: requestReducer,
    notifications: notificationReducer,
  },
});

export default store;