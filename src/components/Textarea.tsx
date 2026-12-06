import type { TextareaHTMLAttributes } from "react";

const BASE_STYLES = `appearance-none outline-none resize-none font-mono
                     bg-white text-black border border-black/10`;

const WRITABLE_STYLES = `shadow-[0_0_0_0_theme(--color-sky-500)] transition
                         focus:shadow-[0_0_0_0.125em_theme(--color-sky-500)] focus:border-sky-500`;

export default function Textarea({
  className,
  children,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={[BASE_STYLES, props.readOnly ? "" : WRITABLE_STYLES, className].join(" ")}
      {...props}
    >
      {children}
    </textarea>
  );
}
