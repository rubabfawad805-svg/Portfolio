import React from 'react';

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
  className = '',
}) => {
  return (
    <span className={`block w-full text-left ${value ? '' : 'opacity-60'} ${className}`}>
      {value || placeholder}
    </span>
  );
};
