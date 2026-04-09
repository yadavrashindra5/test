'use client'

import "./globals.css";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const totalDuration = 0.65;
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handlePopState = () => {
      // Browser back/forward should play reverse transition direction.
      setDirection(-1);
    };

    const handleDocumentClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const isInternalRoute = href.startsWith("/");
      const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      const isNewTabIntent = anchor.getAttribute("target") === "_blank";

      if (isInternalRoute && !isModifiedClick && !isNewTabIntent) {
        // Normal in-app navigation should use forward animation direction.
        setDirection(1);
      }
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("click", handleDocumentClick, true);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, []);

  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#0f172a" }}>
        <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={pathname}
              style={{ position: "absolute", inset: 0, width: "100%", willChange: "transform, opacity" }}
              initial={{ x: direction === 1 ? "100%" : "-100%", opacity: 0.92, scale: 0.985 }}
              animate={{ x: "0%", opacity: 1, scale: 1 }}
              exit={{
                x: direction === 1 ? "-28%" : "28%",
                opacity: 0.72,
                scale: 0.97,
                transition: {
                  x: {
                    duration: totalDuration,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: totalDuration * 0.9, ease: "easeOut" },
                  scale: { duration: totalDuration, ease: "easeOut" },
                },
              }}
              transition={{
                x: {
                  duration: totalDuration,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: totalDuration * 0.6, ease: "easeOut" },
                scale: { duration: totalDuration, ease: "easeOut" },
              }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </body>
    </html>
  );
}
