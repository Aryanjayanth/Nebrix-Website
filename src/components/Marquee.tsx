import { ReactNode } from "react";

export const Marquee = ({ children, speed = 30 }: { children: ReactNode; speed?: number }) => {
  return (
    <div className="relative overflow-hidden marquee-mask">
      <div className="flex gap-12 animate-marquee whitespace-nowrap" style={{ animationDuration: `${speed}s` }}>
        <div className="flex gap-12 items-center shrink-0">{children}</div>
        <div className="flex gap-12 items-center shrink-0" aria-hidden>{children}</div>
      </div>
    </div>
  );
};
