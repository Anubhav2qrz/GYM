import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
  icon: 'btn-icon',
};
const sizes = {
  xs: 'px-3 py-1.5 text-xs',
  sm: 'px-4 py-2 text-sm',
  md: '',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
};
const Button = forwardRef(({
  children, variant = 'primary', size = 'md', loading = false,
  disabled = false, leftIcon, rightIcon, className = '', fullWidth = false, ...props
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        ${variants[variant]}
        ${size !== 'md' ? sizes[size] : ''}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
});
Button.displayName = 'Button';
export default Button;
