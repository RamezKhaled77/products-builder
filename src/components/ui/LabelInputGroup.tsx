import type { ChangeEvent } from "react";
import type { FormInput } from "../../types";
import { ErrorMsg } from "./ErrorMsg";
import type { ProductSchemaProps } from "../../types";
import clsx from "clsx";

interface LabelInputProps extends FormInput {
  placeholder?: string;
  onchange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: string;
  errors?: ProductSchemaProps | undefined;
}

export const LabelInputGroup = ({
  label,
  type,
  id,
  name,
  onchange,
  value = "",
  errors,
  placeholder = "",
}: LabelInputProps) => {
  return (
    <div className="flex flex-col">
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
        className={clsx(
          "rounded-md border-2 border-gray-300 p-2 focus:border-blue-500 focus:outline-none",
          errors && errors[name] ? "border-red-500" : "",
        )}
      />
      {errors && errors[name] && <ErrorMsg msg={errors[name]} />}
    </div>
  );
};
