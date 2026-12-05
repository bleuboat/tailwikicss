import type { ReactNode } from "react";

export default function EditArea({ children }: { children: ReactNode }) {
  return <div className="flex flex-col flex-[45vh]">{children}</div>
}
