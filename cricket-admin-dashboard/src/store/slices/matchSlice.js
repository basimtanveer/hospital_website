import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  matches: [],
  upcomingMatches: [],
  pastMatches: [],
  currentMatch: null,
  loading: false,
  error: null,
  totalMatches: 0,
  matchRequests: [],
};

const matchSlice = createSlice({
  name: 'match',
  initialState,
  reducers: {
    fetchMatchesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMatchesSuccess: (state, action) => {
      state.loading = false;
      state.matches = action.payload.matches;
      state.totalMatches = action.payload.total;
      
      const now = new Date();
      state.upcomingMatches = action.payload.matches.filter(match => 
        new Date(match.date) > now
      );
      state.pastMatches = action.payload.matches.filter(match => 
        new Date(match.date) <= now
      );
    },
    fetchMatchesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentMatch: (state, action) => {
      state.currentMatch = action.payload;
    },
    setMatchRequests: (state, action) => {
      state.matchRequests = action.payload;
    },
    acceptMatchRequest: (state, action) => {
      const matchId = action.payload;
      state.matchRequests = state.matchRequests.filter(match => match.id !== matchId);
      const match = state.matches.find(m => m.id === matchId);
      if (match) {
        match.status = 'confirmed';
      }
    },
    rejectMatchRequest: (state, action) => {
      const matchId = action.payload;
      state.matchRequests = state.matchRequests.filter(match => match.id !== matchId);
    },
    addMatch: (state, action) => {
      state.matches.push(action.payload);
      state.totalMatches += 1;
      
      const now = new Date();
      if (new Date(action.payload.date) > now) {
        state.upcomingMatches.push(action.payload);
      } else {
        state.pastMatches.push(action.payload);
      }
    },
    updateMatch: (state, action) => {
      const index = state.matches.findIndex(match => match.id === action.payload.id);
      if (index !== -1) {
        state.matches[index] = action.payload;
      }
    },
    deleteMatch: (state, action) => {
      state.matches = state.matches.filter(match => match.id !== action.payload);
      state.upcomingMatches = state.upcomingMatches.filter(match => match.id !== action.payload);
      state.pastMatches = state.pastMatches.filter(match => match.id !== action.payload);
      state.totalMatches -= 1;
    },
    updateMatchScore: (state, action) => {
      const { matchId, score } = action.payload;
      const match = state.matches.find(m => m.id === matchId);
      if (match) {
        match.score = score;
      }
    },
  },
});

export const {
  fetchMatchesStart,
  fetchMatchesSuccess,
  fetchMatchesFailure,
  setCurrentMatch,
  setMatchRequests,
  acceptMatchRequest,
  rejectMatchRequest,
  addMatch,
  updateMatch,
  deleteMatch,
  updateMatchScore,
} = matchSlice.actions;

export default matchSlice.reducer;