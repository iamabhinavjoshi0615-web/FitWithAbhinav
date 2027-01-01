"use client";

import type { MouseEvent, ReactNode } from "react";
import { useDisclaimer } from "@/components/DisclaimerProvider";

interface PlanWhatsAppLinkProps {
  href: string;
  planName?: string;
  className?: string;
  children: ReactNode;
}

export function PlanWhatsAppLink({
  href,
  planName,
  className,
  children,
}: PlanWhatsAppLinkProps) {
  const { openDisclaimer } = useDisclaimer();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    openDisclaimer({ href, planName });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
