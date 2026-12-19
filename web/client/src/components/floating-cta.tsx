'use client';

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Calendar } from "lucide-react";
import { getConsent } from "@/lib/consent";

interface FloatingCTAProps {
  onOpenConsultation: () => void;
}

export function FloatingCTA({ onOpenConsultation }: FloatingCTAProps) {
  const pathname = usePathname() ?? "";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 640 && Boolean(getConsent()));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible || pathname === "/contact") return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:block" data-no-print="true">
      <button
        type="button"
        onClick={onOpenConsultation}
        data-testid="floating-cta-trigger"
        aria-label="Ask for a 30-minute call"
        className="bmk-press inline-flex h-11 items-center gap-2.5 rounded-full border border-[#F6F4EE]/16 bg-[#0D122B] px-5 text-sm font-semibold text-[#F6F4EE] shadow-[0_12px_32px_rgba(13,18,43,0.28)] hover:border-[#F85C70]"
      >
        <Calendar className="h-4 w-4 text-[#F85C70]" aria-hidden />
        <span>Ask for a call</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#F85C70]" aria-hidden />
      </button>
    </div>
  );
}
