import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getNotificationById,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  markNotificationUnread,
} from "../../api/notification.api";

// 🔥 fetch notifications
export const fetchNotifications = createAsyncThunk(
  "notifications/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await getNotifications();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// 🔥 mark read
export const markAsRead = createAsyncThunk(
  "notifications/read",
  async (id, thunkAPI) => {
    try {
      await markNotificationRead(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// mark unread
export const markAsUnread = createAsyncThunk(
  "notifications/unread",
  async (id, thunkAPI) => {
    try {
      await markNotificationUnread(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// mark all
export const markAllAsRead = createAsyncThunk(
  "notifications/markAll",
  async (_, thunkAPI) => {
    try {
      await markAllNotificationsRead();
      return true;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);


export const fetchNotificationById = createAsyncThunk(
  "notifications/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await getNotificationById(id);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

const notificationSlice = createSlice({
  name: "notifications",
  selected: null, 
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        const notif = state.list.find(n => n._id === action.payload);
        if (notif) notif.isRead = true;
      })
      .addCase(markAsUnread.fulfilled, (state, action) => {
        const notif = state.list.find(n => n._id === action.payload);
        if (notif) notif.isRead = false;
      })

      .addCase(markAllAsRead.fulfilled, (state) => {
        state.list.forEach(n => {
          n.isRead = true;
        });
      })
      .addCase(fetchNotificationById.pending, (state) => {
  state.detailLoading = true;
})

.addCase(fetchNotificationById.fulfilled, (state, action) => {
  state.detailLoading = false;
  state.selected = action.payload;
})

.addCase(fetchNotificationById.rejected, (state) => {
  state.detailLoading = false;
})
  },
});

export default notificationSlice.reducer;