import { faBars, faPhone, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useId, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Brand from './Brand.jsx';
import Collapse from './Collapse.jsx';
import Icon from './Icon.jsx';
import NavLink from './NavLink.jsx';
import TextLink from './TextLink.jsx';
import { BUSINESS } from '../constants/business.js';
import { NAV_LINKS } from '../constants/navigation.js';
import { usePagePath } from '../hooks/usePagePath.js';
import { menuClosed, menuToggled, selectActiveSection, selectIsMenuOpen } from '../store/uiSlice.js';

// The bar at the top of the pages, with its links beside each other on desktops and in a menu on phones.
export default function NavBar() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsMenuOpen);
  const activeSection = useSelector(selectActiveSection);
  const path = usePagePath();
  const menuButton = useRef(null);
  const menuId = useId();

  const getCurrent = ({ to, section }) => {
    if (to === path) return 'page';
    return section === activeSection ? 'location' : undefined;
  };
  const renderLinks = (variant) => NAV_LINKS.map((link) => (
    <NavLink key={link.to} variant={variant} to={link.to} icon={link.icon} current={getCurrent(link)} onClick={() => dispatch(menuClosed())}>
      {link.label}
    </NavLink>
  ));

  function closeOnEscape({ key }) {
    if (key !== 'Escape' || !isOpen) return;
    dispatch(menuClosed());
    menuButton.current.focus();
  }

  return (
    <header onKeyDown={closeOnEscape} className="sticky top-0 z-20 border-b border-line bg-surface">
      <div className="container-page flex min-h-[calc(--spacing(20)-1px)] items-center justify-between gap-2 max-lg:pr-2">
        <Brand className="text-label lg:font-heading lg:text-h3" />
        <div className="flex items-center gap-1 lg:gap-8">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">{renderLinks('bar')}</nav>
          <TextLink href={BUSINESS.phone.href} className="flex min-h-12 items-center gap-2 text-button whitespace-nowrap">
            <Icon icon={faPhone} className="w-[1em]" />
            {BUSINESS.phone.label}
          </TextLink>
          <button
            ref={menuButton}
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls={menuId}
            onClick={() => dispatch(menuToggled())}
            className="size-12 cursor-pointer rounded-md text-h3 focus-ring lg:hidden"
          >
            <Icon icon={isOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>
      {/* Over the page, so the text below doesn't jump when it opens. */}
      <div id={menuId} className="absolute inset-x-0 top-20 lg:hidden">
        <Collapse open={isOpen}>
          <nav aria-label="Menu" className="flex flex-col border-b border-line bg-surface px-(--page-gutter) pt-2 pb-6">
            {renderLinks('menu')}
          </nav>
        </Collapse>
      </div>
    </header>
  );
}
