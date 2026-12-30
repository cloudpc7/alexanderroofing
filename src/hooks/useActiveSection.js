import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { sectionEntered, sectionLeft } from '../store/uiSlice.js';

// Only the line across the middle of the window counts, so one section is active at a time.
const MIDDLE = { rootMargin: '-50% 0px -50% 0px' };

// Tells the store which of these sections the visitor is in, so the header can light up its link.
// ids: a list that stays the same, so keep it outside the component.
export function useActiveSection(ids) {
  const dispatch = useDispatch();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        dispatch(isIntersecting ? sectionEntered(target.id) : sectionLeft(target.id));
      }
    }, MIDDLE);
    for (const id of ids) observer.observe(document.getElementById(id));

    return () => {
      observer.disconnect();
      for (const id of ids) dispatch(sectionLeft(id));
    };
  }, [dispatch, ids]);
}
