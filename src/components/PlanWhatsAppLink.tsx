"use client";

import type { MouseEvent, ReactNode } from "react";
import { useDisclaimer } from "@/components/DisclaimerProvider";
import type { PlanCategory } from "@/data/intake";

interface PlanWhatsAppLinkProps {
  href: string;
  planName?: string;
  planCategory?: PlanCategory;
  className?: string;
  children: ReactNode;
}

export function PlanWhatsAppLink({
  href,
  planName,
  planCategory,
  className,
  children,
}: PlanWhatsAppLinkProps) {
  const { openDisclaimer } = useDisclaimer();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    openDisclaimer({ href, planName, planCategory });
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
