"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import WhatsAppBubble from "@/components/layout/WhatsAppBubble";
import CallBubble from "@/components/layout/CallBubble";
import GuidedChatbotShell from "@/components/chatbot/GuidedChatbotShell";

const UK_PAGE_PATH = "/canada-immigration-from-uk";

/** Reuses the shared contact actions and lays them in a row on narrow UK pages. */
export default function SiteContactActions({ whatsappHref = "" }) {
  const pathname = usePathname();
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 880px)");
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const useMobileRail = pathname === UK_PAGE_PATH && isPhone;
  const position = (right) => useMobileRail ? { right, bottom: 72 } : undefined;

  useEffect(() => {
    if (!useMobileRail) return undefined;
    const placements = [
      [".cmg-floating-bubble--call", 12],
      [".cmg-floating-bubble--whatsapp", 66],
      [".cmg-floating-bubble--chat", 120],
    ];
    const placed = placements
      .map(([selector, right]) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        element.style.setProperty("right", `${right}px`, "important");
        element.style.setProperty("bottom", "72px", "important");
        return element;
      })
      .filter(Boolean);
    return () => placed.forEach((element) => {
      element.style.removeProperty("right");
      element.style.removeProperty("bottom");
    });
  }, [useMobileRail]);

  return (
    <>
      <WhatsAppBubble style={position(66)} />
      <CallBubble style={position(12)} />
      <GuidedChatbotShell whatsappHref={whatsappHref} launcherStyle={position(120)} />
    </>
  );
}
