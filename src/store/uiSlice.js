import { createSlice } from '@reduxjs/toolkit';

// What is open or on screen, for parts of the site that aren't inside each other: the header follows the page's sections,
// and a link on the home page opens a form on the services page.
const uiSlice = createSlice({
  name: 'ui',
  initialState: { isMenuOpen: false, activeSection: null, openForms: {} },
  reducers: {
    menuToggled: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    menuClosed: (state) => {
      state.isMenuOpen = false;
    },
    sectionEntered: (state, { payload: id }) => {
      state.activeSection = id;
    },
    // Sections can report in any order, so only the one that is active can clear it.
    sectionLeft: (state, { payload: id }) => {
      if (state.activeSection === id) state.activeSection = null;
    },
    formToggled: (state, { payload: service }) => {
      state.openForms[service] = !state.openForms[service];
    },
    formOpened: (state, { payload: service }) => {
      state.openForms[service] = true;
    },
  },
});

export const { menuToggled, menuClosed, sectionEntered, sectionLeft, formToggled, formOpened } = uiSlice.actions;
export const selectIsMenuOpen = (state) => state.ui.isMenuOpen;
export const selectActiveSection = (state) => state.ui.activeSection;
export const selectIsFormOpen = (service) => (state) => Boolean(state.ui.openForms[service]);
export default uiSlice.reducer;
