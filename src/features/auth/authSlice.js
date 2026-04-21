// store/slices/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import endpoints from "../../api/endpoints";

// Register User
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      // Remove confirmPassword before sending to backend
      const { confirmPassword, ...dataToSend } = userData;
      
      const response = await api.post(endpoints.REGISTER, dataToSend);
      
if (response.data.accesstoken) {
  localStorage.setItem("token", response.data.accesstoken);

  // 🔥 ADD THIS (IMPORTANT)
  localStorage.setItem("refreshToken", response.data.refreshToken);

  localStorage.setItem(
    "user",
    JSON.stringify({
      name: response.data.name,
      email: response.data.email,
    })
  );
}
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Login User
export const loginUser = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.post(endpoints.LOGIN, userData);
      
if (response.data.accesstoken) {
  localStorage.setItem("token", response.data.accesstoken);

  localStorage.setItem(
    "user",
    JSON.stringify({
      name: response.data.name,
      email: response.data.email,
    })
  );
}
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.log("Logout API failed, ignoring...");
    }

    // ALWAYS clear local data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return {};
  }
);

// Check auth state on app load
export const checkAuthState = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      
      if (token && user) {
        return { token, user: JSON.parse(user) };
      }
      return null;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// FORGOT PASSWORD
export const forgotPasswordThunk = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      const res = await api.post(endpoints.FORGOT_PASSWORD, { email });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// RESET PASSWORD (OTP)
export const resetPasswordThunk = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, newPassword }, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${endpoints.RESET_PASSWORD}/${token}`,
        { newPassword }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
  success: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      // Register Cases
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.user = action.payload.user || null;
        state.token = action.payload.accesstoken;
        state.isAuthenticated = !!action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })
      
      // Login Cases
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
.addCase(loginUser.fulfilled, (state, action) => {
  state.loading = false;
  state.success = true;

  state.user = {
    name: action.payload.name,
    email: action.payload.email,
  };

  state.token = action.payload.accesstoken;
  state.isAuthenticated = true;
})
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })
      
      // Logout Cases
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.success = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.loading = false;
        // Still clear local state even if API fails
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      
      // Check Auth Cases
      .addCase(checkAuthState.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
        }
      })
      .addCase(forgotPasswordThunk.pending, (state) => {
  state.loading = true;
})
.addCase(forgotPasswordThunk.fulfilled, (state) => {
  state.loading = false;
  state.success = true;
})
.addCase(forgotPasswordThunk.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})

.addCase(resetPasswordThunk.pending, (state) => {
  state.loading = true;
})
.addCase(resetPasswordThunk.fulfilled, (state) => {
  state.loading = false;
  state.success = true;
})
.addCase(resetPasswordThunk.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})
  },
});

export const { clearError, clearSuccess, logout } = authSlice.actions;
export default authSlice.reducer;