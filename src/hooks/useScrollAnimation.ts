import { useRef } from "react";
import { useInView } from "framer-motion";

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(margin: `${number}px` = "-80px") {
  const ref = useRef<T>(null);
  const isInView = useInView(ref, { once: true, margin });
  return { ref, isInView };
}
