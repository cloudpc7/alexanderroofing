import { useLocation } from 'react-router';

// The address of the page, such as /services. Some hosts put a slash behind it, and this leaves that out.
export const usePagePath = () => useLocation().pathname.replace(/(.)\/$/, '$1');
