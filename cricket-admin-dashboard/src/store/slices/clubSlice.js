import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  clubs: [],
  currentClub: null,
  availableClubs: [],
  loading: false,
  error: null,
  totalClubs: 0,
  pendingClubRequests: [],
  grounds: [],
};

const clubSlice = createSlice({
  name: 'club',
  initialState,
  reducers: {
    fetchClubsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchClubsSuccess: (state, action) => {
      state.loading = false;
      state.clubs = action.payload.clubs;
      state.totalClubs = action.payload.total;
    },
    fetchClubsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentClub: (state, action) => {
      state.currentClub = action.payload;
    },
    setAvailableClubs: (state, action) => {
      state.availableClubs = action.payload;
    },
    setPendingClubRequests: (state, action) => {
      state.pendingClubRequests = action.payload;
    },
    approveClubRequest: (state, action) => {
      const clubId = action.payload;
      state.pendingClubRequests = state.pendingClubRequests.filter(club => club.id !== clubId);
      const club = state.clubs.find(c => c.id === clubId);
      if (club) {
        club.status = 'approved';
      }
    },
    rejectClubRequest: (state, action) => {
      const clubId = action.payload;
      state.pendingClubRequests = state.pendingClubRequests.filter(club => club.id !== clubId);
      const club = state.clubs.find(c => c.id === clubId);
      if (club) {
        club.status = 'rejected';
      }
    },
    addClub: (state, action) => {
      state.clubs.push(action.payload);
      state.totalClubs += 1;
    },
    updateClub: (state, action) => {
      const index = state.clubs.findIndex(club => club.id === action.payload.id);
      if (index !== -1) {
        state.clubs[index] = action.payload;
      }
    },
    deleteClub: (state, action) => {
      state.clubs = state.clubs.filter(club => club.id !== action.payload);
      state.totalClubs -= 1;
    },
    setGrounds: (state, action) => {
      state.grounds = action.payload;
    },
    addGround: (state, action) => {
      state.grounds.push(action.payload);
    },
    updateGround: (state, action) => {
      const index = state.grounds.findIndex(ground => ground.id === action.payload.id);
      if (index !== -1) {
        state.grounds[index] = action.payload;
      }
    },
    deleteGround: (state, action) => {
      state.grounds = state.grounds.filter(ground => ground.id !== action.payload);
    },
  },
});

export const {
  fetchClubsStart,
  fetchClubsSuccess,
  fetchClubsFailure,
  setCurrentClub,
  setAvailableClubs,
  setPendingClubRequests,
  approveClubRequest,
  rejectClubRequest,
  addClub,
  updateClub,
  deleteClub,
  setGrounds,
  addGround,
  updateGround,
  deleteGround,
} = clubSlice.actions;

export default clubSlice.reducer;