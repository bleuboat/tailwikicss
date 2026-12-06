import type { ReactNode } from "react";

export default function EditArea({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={[`flex flex-col flex-[max(45vh,45%)]`, className].join(" ")}>{children}</div>
  );
}
