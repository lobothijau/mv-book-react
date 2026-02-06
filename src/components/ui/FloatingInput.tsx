import { forwardRef, useState, useId } from 'react';
import { cn } from '@/utils/cn';

type FloatingInputState = 'default' | 'error' | 'success';

export interface FloatingInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  state?: FloatingInputState;
  helperText?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  (
    {
      className,
      label,
      state = 'default',
      helperText,
      leadingIcon,
      trailingIcon,
      disabled,
      value,
      defaultValue,
      placeholder,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const id = useId();
    const inputId = props.id || id;

    const hasValue = value !== undefined ? String(value).length > 0 : false;
    const isFloating = isFocused || hasValue || !!placeholder;

    const borderColor =
      state === 'error'
        ? 'border-destructive'
        : state === 'success'
          ? 'border-success'
          : isFocused
            ? 'border-primary'
            : 'border-input';

    const labelColor =
      state === 'error'
        ? 'text-destructive'
        : state === 'success'
          ? 'text-success'
          : isFocused
            ? 'text-primary'
            : 'text-placeholder';

    const helperColor =
      state === 'error'
        ? 'text-destructive'
        : state === 'success'
          ? 'text-success'
          : 'text-muted-foreground';

    return (
      <div className={cn('relative', className)}>
        <div
          className={cn(
            'relative rounded-lg border transition-colors',
            borderColor,
            isFocused && 'border-2',
            !isFocused && 'border',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          {leadingIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {leadingIcon}
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            placeholder={isFloating ? placeholder : undefined}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            className={cn(
              'w-full bg-transparent pt-5 pb-2 text-sm text-foreground outline-none disabled:cursor-not-allowed',
              leadingIcon ? 'pl-10' : 'pl-3',
              trailingIcon ? 'pr-10' : 'pr-3'
            )}
            {...props}
          />

          <label
            htmlFor={inputId}
            className={cn(
              'absolute transition-all duration-200 pointer-events-none',
              labelColor,
              isFloating
                ? cn(
                    'text-xs top-1.5',
                    leadingIcon ? 'left-10' : 'left-3'
                  )
                : cn(
                    'text-sm top-1/2 -translate-y-1/2',
                    leadingIcon ? 'left-10' : 'left-3'
                  )
            )}
          >
            {label}
          </label>

          {trailingIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {trailingIcon}
            </div>
          )}
        </div>

        {helperText && (
          <p className={cn('text-xs mt-1 ml-3', helperColor)}>{helperText}</p>
        )}
      </div>
    );
  }
);
FloatingInput.displayName = 'FloatingInput';

export { FloatingInput };
