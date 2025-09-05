import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import clubReducer from './slices/clubSlice';
import matchReducer from './slices/matchSlice';
import playerReducer from './slices/playerSlice';
import dashboardReducer from './slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    club: clubReducer,
    match: matchReducer,
    player: playerReducer,
    dashboard: dashboardReducer,
  },
});