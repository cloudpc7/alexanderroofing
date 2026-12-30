import Collapse from './Collapse.jsx';

// The message under a field. Say how to fix it, such as "Enter a 10-digit phone number."
export default function FieldError({ id, children }) {
  return (
    <Collapse open={Boolean(children)}>
      <p id={id} className="pt-2 text-small text-danger">{children}</p>
    </Collapse>
  );
}
