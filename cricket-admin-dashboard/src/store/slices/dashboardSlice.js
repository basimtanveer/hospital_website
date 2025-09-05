import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: {
    totalUsers: 0,
    totalClubs: 0,
    totalMatches: 0,
    totalPlayers: 0,
    pendingApprovals: 0,
    activeMatches: 0,
  },
  recentActivities: [],
  chartData: {
    matchesPerMonth: [],
    playerPerformance: [],
    clubGrowth: [],
    userRegistrations: [],
  },
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    fetchDashboardDataStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDashboardDataSuccess: (state, action) => {
      state.loading = false;
      state.stats = action.payload.stats;
      state.recentActivities = action.payload.recentActivities;
      state.chartData = action.payload.chartData;
    },
    fetchDashboardDataFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    addRecentActivity: (state, action) => {
      state.recentActivities.unshift(action.payload);
      if (state.recentActivities.length > 10) {
        state.recentActivities.pop();
      }
    },
    updateChartData: (state, action) => {
      state.chartData = { ...state.chartData, ...action.payload };
    },
  },
});

export const {
  fetchDashboardDataStart,
  fetchDashboardDataSuccess,
  fetchDashboardDataFailure,
  updateStats,
  addRecentActivity,
  updateChartData,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;