import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  admins: [],
  players: [],
  currentUser: null,
  loading: false,
  error: null,
  totalUsers: 0,
  pendingApprovals: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    fetchUsersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchUsersSuccess: (state, action) => {
      state.loading = false;
      state.users = action.payload.users;
      state.totalUsers = action.payload.total;
    },
    fetchUsersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setAdmins: (state, action) => {
      state.admins = action.payload;
    },
    setPlayers: (state, action) => {
      state.players = action.payload;
    },
    setPendingApprovals: (state, action) => {
      state.pendingApprovals = action.payload;
    },
    approveUser: (state, action) => {
      const userId = action.payload;
      state.pendingApprovals = state.pendingApprovals.filter(user => user.id !== userId);
      const user = state.users.find(u => u.id === userId);
      if (user) {
        user.status = 'approved';
      }
    },
    rejectUser: (state, action) => {
      const userId = action.payload;
      state.pendingApprovals = state.pendingApprovals.filter(user => user.id !== userId);
      const user = state.users.find(u => u.id === userId);
      if (user) {
        user.status = 'rejected';
      }
    },
    addUser: (state, action) => {
      state.users.push(action.payload);
      state.totalUsers += 1;
    },
    updateUserData: (state, action) => {
      const index = state.users.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
      state.totalUsers -= 1;
    },
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
  },
});

export const {
  fetchUsersStart,
  fetchUsersSuccess,
  fetchUsersFailure,
  setAdmins,
  setPlayers,
  setPendingApprovals,
  approveUser,
  rejectUser,
  addUser,
  updateUserData,
  deleteUser,
  setCurrentUser,
} = userSlice.actions;

export default userSlice.reducer;