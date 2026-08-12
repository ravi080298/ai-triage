export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface DropdownConfig<T extends string = string> {
  id: string;
  label?: string;
  placeholder?: string;
  options: DropdownOption<T>[];
  className?: string;
  error?: string;
  required?: boolean;
}

export interface DropdownProps<T extends string = string> {
  config: DropdownConfig<T>;
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}
