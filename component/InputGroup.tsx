import { Info } from 'lucide-react';

interface InputGroupProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: 'text' | 'number';
  placeholder?: string;
  error?: string;
  tooltip?: string;
  prefix?: string;
  suffix?: string;
  required?: boolean;
}

export const InputGroup: React.FC<InputGroupProps> = ({
  label,
  value,
  onChange,
  type = 'number',
  placeholder,
  error,
  tooltip,
  prefix,
  suffix,
  required
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
          {label}
          {required && <span className="text-red-500">*</span>}
          {tooltip && (
            <div className="group relative">
              <Info size={14} className="text-slate-400 cursor-help" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                {tooltip}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
              </div>
            </div>
          )}
        </label>
      </div>
      
      <div className="relative">
        {prefix && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
            {prefix}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`
            w-full bg-white border rounded-md py-2 text-sm transition-all focus:outline-none focus:ring-2
            ${prefix ? 'pl-7' : 'pl-3'}
            ${suffix ? 'pr-8' : 'pr-3'}
            ${error 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-200 text-red-900' 
              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100 text-slate-900'
            }
          `}
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm pointer-events-none">
            {suffix}
          </div>
        )}
      </div>
      
      {error && (
        <span className="text-xs text-red-600 font-medium animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
};