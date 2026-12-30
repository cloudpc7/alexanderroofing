import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from './Button.jsx';
import Collapse from './Collapse.jsx';
import Input from './Input.jsx';
import TextLink from './TextLink.jsx';
import { BUSINESS } from '../constants/business.js';
import { FIELDS } from '../constants/forms.js';
import { fieldChanged, selectDraft, selectStatus, sendRequest, STATUS } from '../store/requestSlice.js';

const getError = (field, value) => (FIELDS[field].isValid(value.trim()) ? undefined : FIELDS[field].error);

const phoneLink = <TextLink href={BUSINESS.phone.href} className="font-bold whitespace-nowrap">{BUSINESS.phone.label}</TextLink>;

// The form on the home page and in every service. fields: their names in constants/forms.js.
// What the visitor types is in the store, because the forms share it. The errors belong to this form alone.
export default function RequestForm({ service, fields, submitLabel }) {
  const dispatch = useDispatch();
  const draft = useSelector(selectDraft);
  const status = useSelector(selectStatus(service));
  const [errors, setErrors] = useState({});

  function handleChange({ target: { name, value } }) {
    dispatch(fieldChanged({ field: name, value }));
    // An error leaves as soon as it is fixed. New ones only come after sending, not while someone is still typing.
    if (errors[name]) setErrors({ ...errors, [name]: getError(name, value) });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (status === STATUS.sending) return;
    setErrors(Object.fromEntries(fields.map((field) => [field, getError(field, draft[field])])));
    const firstWrong = fields.find((field) => getError(field, draft[field]));
    if (firstWrong) event.currentTarget.elements[firstWrong].focus();
    else dispatch(sendRequest({ service, fields }));
  }

  return (
    <>
      {status !== STATUS.sent && (
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
          {fields.map((field) => {
            const { label, placeholder, type, autoComplete, optional } = FIELDS[field];
            return (
              <Input
                key={field}
                name={field}
                label={label}
                placeholder={placeholder}
                type={type}
                autoComplete={autoComplete}
                required={!optional}
                value={draft[field]}
                error={errors[field]}
                onChange={handleChange}
              />
            );
          })}
          <Button type="submit" block loading={status === STATUS.sending}>
            {status === STATUS.sending ? 'Sending…' : submitLabel}
          </Button>
        </form>
      )}
      {/* Always here, so screen readers read out what appears in it. */}
      <div role="status">
        {status === STATUS.sent ? (
          <div className="flex flex-col gap-2">
            <p className="font-heading text-h3">Request sent</p>
            <p className="text-muted">Thank you. We’ll get back to you about your roof. For anything urgent, call {phoneLink}.</p>
          </div>
        ) : (
          <Collapse open={status === STATUS.failed}>
            <p className="pt-4 text-danger">We couldn’t send your request. Please call {phoneLink} instead.</p>
          </Collapse>
        )}
      </div>
    </>
  );
}
