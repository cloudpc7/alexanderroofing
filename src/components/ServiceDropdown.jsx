import { animated, useSpring } from '@react-spring/web';
import { useId } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Collapse from './Collapse.jsx';
import Icon from './Icon.jsx';
import RequestForm from './RequestForm.jsx';
import chevronIcon from '../assets/icons/chevron.svg';
import { SERVICE_FIELDS } from '../constants/forms.js';
import { SPRING } from '../constants/motion.js';
import { formToggled, selectIsFormOpen } from '../store/uiSlice.js';
import { classNames } from '../utils/classNames.js';

// The form of one service, behind a button that opens and closes it. Links such as /services#repair open it too.
export default function ServiceDropdown({ service: { id, formLabel, submitLabel } }) {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsFormOpen(id));
  const panelId = useId();
  const chevronStyle = useSpring({ rotate: isOpen ? 180 : 0, config: SPRING.open });

  return (
    <div className="overflow-hidden rounded-lg border border-action bg-surface">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => dispatch(formToggled(id))}
        className={classNames(
          'flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-body-lg focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink',
          !isOpen && 'group hover:bg-action hover:text-on-action',
        )}
      >
        {formLabel}
        <animated.span style={chevronStyle} className="flex text-action group-hover:text-on-action">
          <Icon icon={chevronIcon} className="size-6" />
        </animated.span>
      </button>
      <div id={panelId}>
        <Collapse open={isOpen}>
          <div className="px-6 pt-2 pb-6">
            <RequestForm service={id} fields={SERVICE_FIELDS} submitLabel={submitLabel} />
          </div>
        </Collapse>
      </div>
    </div>
  );
}
