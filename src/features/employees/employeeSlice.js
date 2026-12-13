import { createSelector, createSlice } from '@reduxjs/toolkit';
import { addEmployee, fetchEmployees } from './employeeThunks';

const initialState = {
  list: [],
  added: [],
  status: 'idle',
  error: null,
  requestId: null,
  lastUpdated: null,
  addStatus: 'idle',
  addError: null,
};

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    resetAddStatus(state) {
      state.addStatus = 'idle';
      state.addError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state, { meta }) => {
        state.status = 'loading';
        state.requestId = meta.requestId;
      })
      .addCase(fetchEmployees.fulfilled, (state, { meta, payload }) => {
        if (meta.requestId !== state.requestId) return;
        state.status = 'succeeded';
        state.list = payload;
        state.error = null;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchEmployees.rejected, (state, { meta, error }) => {
        if (meta.requestId !== state.requestId || meta.aborted) return;
        state.status = 'failed';
        state.error = error.message;
      })
      .addCase(addEmployee.pending, (state) => {
        state.addStatus = 'loading';
        state.addError = null;
      })
      .addCase(addEmployee.fulfilled, (state, { payload }) => {
        // the API gives the same id for every POST
        const lastId = Math.max(0, ...state.added.map((e) => e.id));
        state.added.push({ ...payload, id: Math.max(payload.id, lastId + 1) });
        state.addStatus = 'succeeded';
      })
      .addCase(addEmployee.rejected, (state, { payload, error }) => {
        state.addStatus = 'failed';
        state.addError = payload || error.message;
      });
  },
});

export const selectEmployees = createSelector(
  [(state) => state.employees.added, (state) => state.employees.list],
  (added, list) => [...added, ...list]
);

export const { resetAddStatus } = employeeSlice.actions;
export default employeeSlice.reducer;
