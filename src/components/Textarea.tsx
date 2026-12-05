import type { TextareaHTMLAttributes } from "react";

export default function Textarea(props: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "children">) {
  return (
    <textarea
      className="appearance-none outline-none resize-none flex-1 font-mono
                 bg-white text-black border border-black/10 shadow-[0_0_0_0_theme(--color-sky-500)] transition
                 focus:shadow-[0_0_0_0.125em_theme(--color-sky-500)] focus:border-sky-500"
      {...props}
    />
  );
}
