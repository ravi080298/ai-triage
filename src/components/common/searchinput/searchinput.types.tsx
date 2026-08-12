export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  debounceMs?: number;
  placeholder?: string;
  className?: string;
  ariaLabel?: string; // 👈 Add this optional prop
}
