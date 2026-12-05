import clsx from "clsx";
import type { ReactNode } from "react";

const buttonVariants = {
  default: "bg-indigo-600 text-white hover:bg-indigo-700 ",
  edit: "bg-blue-600 text-white hover:bg-blue-700 ",
  delete: "bg-red-600 text-white hover:bg-red-700 ",
  save: "bg-green-600 text-white hover:bg-green-700 ",
  cancel: "bg-gray-500 text-zinc-100 hover:bg-gray-600 ",
};

type ButtonVariantsKeys = keyof typeof buttonVariants;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariantsKeys;
  classes?: string;
  width?: "w-full" | "w-fit";
  handleClick?: () => void;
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
        "cursor-pointer rounded-md px-6 py-2 text-lg font-medium transition",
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
