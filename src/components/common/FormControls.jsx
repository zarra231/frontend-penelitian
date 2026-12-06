import Combobox from "./Combobox";

export function FormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  children,
  className = "",
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
        >
          {label}
          {required && <span className="ml-1 text-rose-600">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      ) : (
        hint && <p className="text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}

export function TextInput({ mono = false, className = "", ...props }) {
  return (
    <input
      className={`uika-input ${mono ? "font-mono" : ""} ${className}`}
      {...props}
    />
  );
}

export function DateInput({ className = "", ...props }) {
  return <input type="date" className={`uika-input font-mono ${className}`} {...props} />;
}

export function SelectInput({
  id,
  name,
  "aria-label": ariaLabel,
  options = [],
  value,
  onChange,
  placeholder = "-- Pilih --",
  disabled = false,
  allowClear = false,
  searchable = false,
  className = "",
}) {
  const isCompact =
    className.includes("py-1.5") || className.includes("text-xs");
  const containerClassName = className
    .split(/\s+/)
    .filter((token) => token && !/^(py-|px-|text-)/.test(token))
    .join(" ");

  return (
    <Combobox
      id={id}
      aria-label={ariaLabel}
      options={options}
      value={value}
      disabled={disabled}
      allowClear={allowClear}
      compact={isCompact}
      inlineSearch
      searchable={searchable}
      filterNone={false}
      placeholder={placeholder}
      className={containerClassName}
      onChange={(val) =>
        onChange?.({
          target: {
            value: val ?? "",
            id,
            name,
          },
        })
      }
    />
  );
}

export function TextareaInput({ rows = 3, className = "", ...props }) {
  return <textarea rows={rows} className={`uika-input resize-y ${className}`} {...props} />;
}
