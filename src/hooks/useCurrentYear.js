import { useSyncExternalStore } from 'react';

const FIRST_YEAR = 2026;
const subscribe = () => () => {};

// The year for the copyright line. The build can't know when a page is read, so its HTML has the year the site was made,
// and the browser replaces that.
export const useCurrentYear = () => useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => FIRST_YEAR);
