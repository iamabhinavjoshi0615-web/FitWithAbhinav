"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  IntakeSheetModal,
  type IntakeTarget,
} from "@/components/IntakeSheetModal";

interface DisclaimerContextValue {
  openDisclaimer: (target: IntakeTarget) => void;
}

const DisclaimerContext = createContext<DisclaimerContextValue | null>(null);

export function useDisclaimer(): DisclaimerContextValue {
  const ctx = useContext(DisclaimerContext);
  if (!ctx) {
    throw new Error("useDisclaimer must be used within a DisclaimerProvider");
  }
  return ctx;
}

export function DisclaimerProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<IntakeTarget | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const openDisclaimer = useCallback((nextTarget: IntakeTarget) => {
    setSessionKey((prev) => prev + 1);
    setTarget(nextTarget);
  }, []);

  const closeDisclaimer = useCallback(() => {
    setTarget(null);
  }, []);

  return (
    <DisclaimerContext.Provider value={{ openDisclaimer }}>
      {children}
      {target && (
        <IntakeSheetModal
          key={sessionKey}
          target={target}
          onClose={closeDisclaimer}
        />
      )}
    </DisclaimerContext.Provider>
  );
}
