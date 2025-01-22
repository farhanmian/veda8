import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  containerClassName?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  className,
  label,
  containerClassName,
  error,
  ...props
}) => {
  const classes = className;
  return (
    <div className={containerClassName || ""}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        {...props}
        className={`w-full px-3 py-2 border ${
          error ? "border-red-600" : "border-gray-300"
        } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${classes}`}
      />
      {error && <p className="font-medium text-sm text-red-600">{error}</p>}
    </div>
  );
};
Input.displayName = "Input";

export { Input };
