import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { postRequest } from '../utils/postRequest.js';

export const STATUS = { idle: 'idle', sending: 'sending', sent: 'sent', failed: 'failed' };

const EMPTY_DRAFT = { name: '', phone: '', email: '', address: '' };

// Sends a form. service: the id of a service, or "quote" for the form on the home page.
// fields: the ones that form has, so nothing is sent that the visitor doesn't see there.
export const sendRequest = createAsyncThunk('request/send', ({ service, fields }, { getState }) => {
  const { draft } = getState().request;
  return postRequest({ service, ...Object.fromEntries(fields.map((field) => [field, draft[field].trim()])) });
});

const setStatus = (status) => (state, { meta }) => {
  state.statuses[meta.arg.service] = status;
};

// All forms share one draft: what a visitor typed in one is already there in the next. Each form has its own status.
const requestSlice = createSlice({
  name: 'request',
  initialState: { draft: EMPTY_DRAFT, statuses: {} },
  reducers: {
    fieldChanged: (state, { payload: { field, value } }) => {
      state.draft[field] = value;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendRequest.pending, setStatus(STATUS.sending))
      .addCase(sendRequest.fulfilled, setStatus(STATUS.sent))
      .addCase(sendRequest.rejected, setStatus(STATUS.failed));
  },
});

export const { fieldChanged } = requestSlice.actions;
export const selectDraft = (state) => state.request.draft;
export const selectStatus = (service) => (state) => state.request.statuses[service] ?? STATUS.idle;
export default requestSlice.reducer;
