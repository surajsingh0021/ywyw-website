import { useId, useState } from "react";
import Icon from "./Icon";

/*
  Form fields for 45+ users:
  - Labels ALWAYS visible above the field (never placeholder-only).
  - 16px+ text, ≥44px targets, clear focus, plain-English inline validation.
  - Error/success carried by icon + text + colour (never colour alone).
*/

function fieldClasses({ error, success }) {
  const baseRing =
    "w-full min-h-11 rounded-md border bg-surface px-4 py-3 text-body text-ink placeholder:text-muted/70 " +
    "transition-colors duration-brand ease-brand focus:outline-none";
  if (error) {
    return `${baseRing} border-error focus-visible:ring-0 focus:border-error focus:shadow-[0_0_0_3px_rgb(var(--c-error)/0.25)]`;
  }
  if (success) {
    return `${baseRing} border-success focus:border-success focus:shadow-[0_0_0_3px_rgb(var(--c-success)/0.22)]`;
  }
  return `${baseRing} border-line hover:border-taupe-400 focus:border-primary focus:shadow-[0_0_0_3px_rgb(var(--c-primary)/0.22)]`;
}

function Helper({ id, error, success, hint }) {
  if (error) {
    return (
      <p id={id} className="flex items-center gap-1.5 text-small text-error font-600">
        <Icon name="alert" size={15} /> {error}
      </p>
    );
  }
  if (success) {
    return (
      <p id={id} className="flex items-center gap-1.5 text-small text-success font-600">
        <Icon name="check" size={15} /> {success}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="text-small text-bark-600">
        {hint}
      </p>
    );
  }
  return null;
}

export function Label({ htmlFor, children, optional }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-small font-700 text-bark-700">
      {children}
      {optional && <span className="font-400 text-bark-600">(optional)</span>}
    </label>
  );
}

export function Input({ label, hint, error, success, optional, icon, type = "text", className = "", id, ...rest }) {
  const autoId = useId();
  const fieldId = id || autoId;
  const helpId = `${fieldId}-help`;
  return (
    <div className={["flex flex-col gap-2", className].join(" ")}>
      {label && (
        <Label htmlFor={fieldId} optional={optional}>
          {label}
        </Label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Icon name={icon} size={18} />
          </span>
        )}
        <input
          id={fieldId}
          type={type}
          aria-invalid={!!error}
          aria-describedby={error || success || hint ? helpId : undefined}
          className={[fieldClasses({ error, success }), icon ? "pl-10" : ""].join(" ")}
          {...rest}
        />
      </div>
      <Helper id={helpId} error={error} success={success} hint={hint} />
    </div>
  );
}

export function PasswordInput({ label, hint, error, success, id, ...rest }) {
  const [show, setShow] = useState(false);
  const autoId = useId();
  const fieldId = id || autoId;
  const helpId = `${fieldId}-help`;
  return (
    <div className="flex flex-col gap-2">
      {label && <Label htmlFor={fieldId}>{label}</Label>}
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <Icon name="lock" size={18} />
        </span>
        <input
          id={fieldId}
          type={show ? "text" : "password"}
          aria-invalid={!!error}
          aria-describedby={error || success || hint ? helpId : undefined}
          className={[fieldClasses({ error, success }), "pl-10 pr-12"].join(" ")}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-2 top-1/2 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:text-ink"
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
        >
          <Icon name={show ? "eyeOff" : "eye"} size={18} />
        </button>
      </div>
      <Helper id={helpId} error={error} success={success} hint={hint} />
    </div>
  );
}

export function Textarea({ label, hint, error, success, optional, rows = 5, className = "", id, ...rest }) {
  const autoId = useId();
  const fieldId = id || autoId;
  const helpId = `${fieldId}-help`;
  return (
    <div className={["flex flex-col gap-2", className].join(" ")}>
      {label && (
        <Label htmlFor={fieldId} optional={optional}>
          {label}
        </Label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error || success || hint ? helpId : undefined}
        className={`${fieldClasses({ error, success })} resize-y leading-relaxed`}
        {...rest}
      />
      <Helper id={helpId} error={error} success={success} hint={hint} />
    </div>
  );
}

export function Select({ label, hint, error, optional, children, className = "", id, ...rest }) {
  const autoId = useId();
  const fieldId = id || autoId;
  const helpId = `${fieldId}-help`;
  return (
    <div className={["flex flex-col gap-2", className].join(" ")}>
      {label && (
        <Label htmlFor={fieldId} optional={optional}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          id={fieldId}
          aria-describedby={error || hint ? helpId : undefined}
          className={`${fieldClasses({ error })} appearance-none pr-10`}
          {...rest}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
          <Icon name="chevronDown" size={18} />
        </span>
      </div>
      <Helper id={helpId} error={error} hint={hint} />
    </div>
  );
}

export function Checkbox({ label, id, ...rest }) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <label htmlFor={fieldId} className="flex cursor-pointer items-start gap-3 text-body text-bark-700">
      <input
        id={fieldId}
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-line text-primary accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        {...rest}
      />
      <span className="leading-relaxed">{label}</span>
    </label>
  );
}
