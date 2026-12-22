import React, { useState } from 'react';

interface EditableCaptionProps {
  value: string;
  placeholder: string;
  onChange: (next: string) => void;
  className?: string;
  ariaLabel: string;
}

export const EditableCaption: React.FC<EditableCaptionProps> = ({
  value,
  placeholder,
  onChange,
  className = '',
  ariaLabel,
}) => {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') {
            setEditing(false);
          }
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoFocus
        className={`w-full bg-transparent border-b border-ink/40 focus:border-ink focus:outline-none py-0.5 ${className}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      title="Click to edit caption"
      aria-label={`Edit ${ariaLabel}`}
      className={`block w-full text-left cursor-text hover:opacity-75 transition-opacity ${
        value ? '' : 'opacity-60'
      } ${className}`}
    >
      {value || placeholder}
    </button>
  );
};
