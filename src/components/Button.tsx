import type { ButtonHTMLAttributes } from "react";

export default function Button({
  children,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">) {
  return (
    <button
      className="appearance-none outline-none cursor-pointer
                 inline-flex justify-center items-center px-3 py-2
                 bg-stone-100 hover:bg-stone-300 transition-colors"
      {...props}
    >
      {children}
    </button>
  );
}
