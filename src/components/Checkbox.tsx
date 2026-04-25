import { Check } from 'lucide-react';
import { cn } from '../utils/cn';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  className?: string;
}

export function Checkbox({ checked, onChange, className }: CheckboxProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
        checked
          ? 'bg-primary border-primary shadow-[0_0_10px_rgba(99,102,241,0.5)]'
          : 'border-gray-500 hover:border-primary hover:bg-primary/10 bg-transparent',
        className
      )}
    >
      <Check
        className={cn(
          'w-3.5 h-3.5 text-white transition-transform duration-300',
          checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        )}
      />
    </button>
  );
}
