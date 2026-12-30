import { useId } from 'react';
import FieldError from './FieldError.jsx';
import { classNames } from '../utils/classNames.js';

// A text field with its label, and with focus, error and disabled states. error: the message to show under it.
export default function Input({ label, error, className, ...rest }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={classNames('has-disabled:opacity-40', className)}>
      <label htmlFor={id} className="mb-2 block text-label">{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...rest}
        className="block w-full rounded-md border border-line-strong bg-surface px-4 py-3 text-body text-ink outline-none placeholder:text-muted focus:border-action focus:ring-1 focus:ring-action disabled:cursor-not-allowed aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger"
      />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
