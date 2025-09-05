import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  players: [],
  currentPlayer: null,
  topBatsmen: [],
  topBowlers: [],
  playerStats: {},
  loading: false,
  error: null,
  totalPlayers: 0,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    fetchPlayersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPlayersSuccess: (state, action) => {
      state.loading = false;
      state.players = action.payload.players;
      state.totalPlayers = action.payload.total;
    },
    fetchPlayersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentPlayer: (state, action) => {
      state.currentPlayer = action.payload;
    },
    setTopBatsmen: (state, action) => {
      state.topBatsmen = action.payload;
    },
    setTopBowlers: (state, action) => {
      state.topBowlers = action.payload;
    },
    setPlayerStats: (state, action) => {
      const { playerId, stats } = action.payload;
      state.playerStats[playerId] = stats;
    },
    addPlayer: (state, action) => {
      state.players.push(action.payload);
      state.totalPlayers += 1;
    },
    updatePlayer: (state, action) => {
      const index = state.players.findIndex(player => player.id === action.payload.id);
      if (index !== -1) {
        state.players[index] = action.payload;
      }
    },
    deletePlayer: (state, action) => {
      state.players = state.players.filter(player => player.id !== action.payload);
      state.totalPlayers -= 1;
    },
    updatePlayerScore: (state, action) => {
      const { playerId, runs, wickets, matches } = action.payload;
      const player = state.players.find(p => p.id === playerId);
      if (player) {
        player.runs = (player.runs || 0) + runs;
        player.wickets = (player.wickets || 0) + wickets;
        player.matches = (player.matches || 0) + matches;
      }
    },
  },
});

export const {
  fetchPlayersStart,
  fetchPlayersSuccess,
  fetchPlayersFailure,
  setCurrentPlayer,
  setTopBatsmen,
  setTopBowlers,
  setPlayerStats,
  addPlayer,
  updatePlayer,
  deletePlayer,
  updatePlayerScore,
} = playerSlice.actions;

export default playerSlice.reducer;