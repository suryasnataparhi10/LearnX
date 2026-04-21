import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllUsers, getMyProfile, getUserById, searchUsers, toggleActive, updateProfile } from "../../api/user.api";

// ✅ Thunks
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPI) => {
    try {
      const res = await getAllUsers();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const fetchSearchResults = createAsyncThunk(
  "users/searchUsers",
  async (query, thunkAPI) => {
    try {
      const res = await searchUsers(query);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (id, thunkAPI) => {
    try {
      const res = await getUserById(id);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const fetchMyProfile = createAsyncThunk(
  "users/fetchMyProfile",
  async (_, thunkAPI) => {
    try {
      const res = await getMyProfile();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const updateMyProfile = createAsyncThunk(
  "users/updateMyProfile",
  async (data, thunkAPI) => {
    try {
      const res = await updateProfile(data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);

export const toggleMyActive = createAsyncThunk(
  "users/toggleActive",
  async (_, thunkAPI) => {
    try {
      const res = await toggleActive();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error");
    }
  }
);
// ✅ Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    user: null,
    loading: false,
    myProfile: null,
    error: null,

  searchResults: [],
  searchLoading: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      // 🔥 GET ALL USERS
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔥 GET USER BY ID
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyProfile.pending, (state) => {
  state.loading = true;
})
.addCase(fetchMyProfile.fulfilled, (state, action) => {
  state.loading = false;
  state.myProfile = action.payload;
})
.addCase(fetchMyProfile.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})
.addCase(updateMyProfile.pending, (state) => {
  state.loading = true;
})
.addCase(updateMyProfile.fulfilled, (state, action) => {
  state.loading = false;
  state.myProfile = action.payload; // update UI instantly
})
.addCase(updateMyProfile.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})
.addCase(fetchSearchResults.pending, (state) => {
  state.searchLoading = true;
})
.addCase(fetchSearchResults.fulfilled, (state, action) => {
  state.searchLoading = false;
  state.searchResults = action.payload;
})
.addCase(fetchSearchResults.rejected, (state) => {
  state.searchLoading = false;
})
.addCase(toggleMyActive.fulfilled, (state, action) => {
  if (state.myProfile) {
    state.myProfile.isActive = action.payload.isActive;
  }
})
  },
});

export default userSlice.reducer;