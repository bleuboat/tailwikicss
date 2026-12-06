import type { ButtonHTMLAttributes } from "react";

const BASE_STYLES = `appearance-none outline-none cursor-pointer
                     inline-flex justify-center items-center px-3 py-2
                     bg-stone-100 hover:bg-stone-300 transition-colors`;

export default function Button({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={[BASE_STYLES, className].join(" ")} {...props}>
      {children}
    </button>
  );
}
