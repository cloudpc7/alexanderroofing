import { configureStore } from '@reduxjs/toolkit';
import request from './requestSlice.js';
import ui from './uiSlice.js';

// Redux holds what several parts of the site share. What only one component needs stays in that component's own state.
// This makes a new store each time, so the build and the tests start every page empty.
export const createStore = () => configureStore({ reducer: { request, ui } });
