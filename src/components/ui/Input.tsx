import React from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  onRightIconClick?: () => void;
  variant?: 'default' | 'filled';
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onRightIconClick,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = 'w-full border rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-0 text-gray-900 bg-white text-sm';
  
  const variantClasses = {
    default: 'border-gray-300 focus:border-accent-500 focus:ring-accent-100',
    filled: 'border-gray-300 bg-gray-50 focus:bg-white focus:border-accent-500 focus:ring-accent-100',
  };

  const stateClasses = error 
    ? 'border-red-300 focus:border-red-500 focus:ring-red-100' 
    : variantClasses[variant];

  const paddingClasses = LeftIcon || RightIcon ? 'pl-10 pr-10' : 'px-4';
  const classes = `${baseClasses} ${stateClasses} ${paddingClasses} py-3 ${className}`;

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {LeftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <LeftIcon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        
        <input
          className={classes}
          {...props}
        />
        
                  {RightIcon && (
            <button
              type="button"
              onClick={onRightIconClick}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <RightIcon className="h-5 w-5 text-gray-400" />
            </button>
          )}
      </div>
      
      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p className="text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
