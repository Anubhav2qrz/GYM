import { forwardRef } from 'react';
const Input = forwardRef(({
  label, error, hint, leftIcon, rightIcon, className = '', 
  inputClassName = '', light = false, required = false, ...props
}, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="input-label">
          {label}{required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          className={`
            ${light ? 'input-light' : 'input'}
            ${leftIcon ? 'pl-10' : ''}
            ${rightIcon ? 'pr-10' : ''}
            ${error ? 'input-error' : ''}
            ${inputClassName}
          `}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-400 flex items-center gap-1">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
});
Input.displayName = 'Input';
export const Textarea = forwardRef(({ label, error, className = '', inputClassName = '', required = false, ...props }, ref) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && (
      <label className="input-label">
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
    )}
    <textarea
      ref={ref}
      className={`input resize-none ${error ? 'input-error' : ''} ${inputClassName}`}
      rows={4}
      {...props}
    />
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
));
Textarea.displayName = 'Textarea';
export const Select = forwardRef(({ label, error, className = '', inputClassName = '', required = false, children, ...props }, ref) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && (
      <label className="input-label">
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
    )}
    <select
      ref={ref}
      className={`input ${error ? 'input-error' : ''} ${inputClassName}`}
      {...props}
    >
      {children}
    </select>
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
));
Select.displayName = 'Select';
export default Input;
