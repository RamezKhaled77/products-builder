interface CircleColorProps extends React.HTMLAttributes<HTMLSpanElement> {
  color: string;
}

export const CircleColor = ({ color, ...rest }: CircleColorProps) => {
  return (
    <span
      style={{ backgroundColor: color }}
      className="h-6 w-6 cursor-pointer rounded-full border-2 border-white shadow-sm"
      {...rest}
    ></span>
  );
};
