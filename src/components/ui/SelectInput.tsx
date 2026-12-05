import { Field, Label, Select } from "@headlessui/react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  value: string;
}

export default function SelectInput({ value, ...rest }: SelectInputProps) {
  return (
    <div className="w-full max-w-md">
      <Field>
        <Label className="text-black">Product Category</Label>
        <div className="relative">
          <Select
            value={value}
            {...rest}
            className={clsx(
              "text-md/6 mt-2 mb-2 block w-full cursor-pointer appearance-none rounded-lg border-none bg-black/5 px-3 py-2 text-black transition hover:bg-black/10",
              "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/25",
            )}
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="delayed">Delayed</option>
            <option value="canceled">Canceled</option>
          </Select>
          <ChevronDown className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-white/60" />
        </div>
      </Field>
    </div>
  );
}
