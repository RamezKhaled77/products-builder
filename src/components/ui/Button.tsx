import clsx from "clsx";
import type { ReactNode } from "react";

const buttonVariants = {
  default: "bg-zinc-600 text-white",
  edit: "bg-blue-600 text-white",
  delete: "bg-red-600 text-white",
  save: "bg-green-600 text-white",
  cancel: "bg-gray-300 text-zinc-800",
};

type ButtonVariantsKeys = keyof typeof buttonVariants;

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariantsKeys;
  classes?: string;
  width?: "w-full" | "w-fit";
  handleClick: () => void;
}

const Button = ({
  children,
  variant = "default",
  classes = "",
  width = "w-full",
  handleClick,
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        "cursor-pointer rounded-md px-6 py-2 text-lg font-medium",
        width,
        buttonVariants[variant],
        classes,
      )}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
