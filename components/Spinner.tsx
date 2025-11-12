import React from 'react';

interface SpinnerProps {
  large?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({ large = false }) => {
  const sizeClasses = large ? 'h-10 w-10' : 'h-5 w-5';
  return (
    <div
      className={`animate-spin rounded-full border-t-2 border-b-2 border-indigo-400 ${sizeClasses}`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};
