import type { ChangeEvent } from "react";
import type { FormInput } from "../../types";

interface LabelInputProps extends FormInput {
  placeholder?: string;
  onchange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: string;
}

export const LabelInputGroup = ({
  label,
  type,
  id,
  name,
  onchange,
  value = "",
  placeholder = "",
}: LabelInputProps) => {
  return (
    <div className="mb-3 flex flex-col">
      <label htmlFor={id} className="pb-1">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        onChange={onchange}
        value={value}
        placeholder={placeholder}
        className="text-md rounded-md border-2 border-gray-300 p-3 shadow-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
      />
    </div>
  );
};
