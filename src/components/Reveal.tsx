import type { ElementType, ReactNode } from "react";
import { useReveal } from "./useReveal";

export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  /** Animate on page load instead of waiting for the element to scroll into view. */
  onLoad?: boolean;
}) {
  const ref = useReveal<HTMLElement>(!onLoad);
  if (onLoad) {
    return (
      <Tag className={`rise ${className}`} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </Tag>
    );
  }
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
