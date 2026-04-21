import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  sendRequest,
  getSentRequests,
  getReceivedRequests,
  cancelRequest,
  respondRequest,
  completeRequest,
} from "../../api/request.api";

// ✅ SEND
export const sendUserRequest = createAsyncThunk(
  "requests/send",
  async (data, thunkAPI) => {
    try {
      const res = await sendRequest(data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ✅ RESPOND (🔥 MAIN ACTION)
export const respondUserRequest = createAsyncThunk(
  "requests/respond",
  async ({ id, data }, thunkAPI) => {
    try {
      const res = await respondRequest(id, data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ✅ FETCH
export const fetchSentRequests = createAsyncThunk(
  "requests/sent",
  async (_, thunkAPI) => {
    try {
      const res = await getSentRequests();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const fetchReceivedRequests = createAsyncThunk(
  "requests/received",
  async (_, thunkAPI) => {
    try {
      const res = await getReceivedRequests();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ✅ CANCEL
export const cancelUserRequest = createAsyncThunk(
  "requests/cancel",
  async (id, thunkAPI) => {
    try {
      const res = await cancelRequest(id);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// ✅ COMPLETE
export const completeUserRequest = createAsyncThunk(
  "requests/complete",
  async (id, thunkAPI) => {
    try {
      const res = await completeRequest(id);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

// 🔥 SLICE
const requestSlice = createSlice({
  name: "requests",
  initialState: {
    sent: [],
    received: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // SEND
      .addCase(sendUserRequest.fulfilled, (state, action) => {
        state.sent.push(action.payload);
      })

      // RESPOND (🔥 KEY PART)
      .addCase(respondUserRequest.fulfilled, (state, action) => {
        const updated = action.payload;

        // update in received
        const rIndex = state.received.findIndex(r => r._id === updated._id);
        if (rIndex !== -1) state.received[rIndex] = updated;

        // update in sent
        const sIndex = state.sent.findIndex(r => r._id === updated._id);
        if (sIndex !== -1) state.sent[sIndex] = updated;
      })

      // SENT
      .addCase(fetchSentRequests.fulfilled, (state, action) => {
        state.sent = action.payload;
      })

      // RECEIVED
      .addCase(fetchReceivedRequests.fulfilled, (state, action) => {
        state.received = action.payload;
      })

      // CANCEL
      .addCase(cancelUserRequest.fulfilled, (state, action) => {
        const index = state.sent.findIndex(r => r._id === action.payload._id);
        if (index !== -1) state.sent[index] = action.payload;
      })

      // COMPLETE
      .addCase(completeUserRequest.fulfilled, (state, action) => {
        const updated = action.payload.request;

        const rIndex = state.received.findIndex(r => r._id === updated._id);
        if (rIndex !== -1) state.received[rIndex] = updated;

        const sIndex = state.sent.findIndex(r => r._id === updated._id);
        if (sIndex !== -1) state.sent[sIndex] = updated;
      });
  },
});

export default requestSlice.reducer;