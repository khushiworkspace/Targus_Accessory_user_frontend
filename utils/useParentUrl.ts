import { useEffect, useState } from "react";

export function useParentOrigin() {
  const [parentOrigin, setParentOrigin] = useState<string>("");
  const appURL = process.env.NEXT_APP_URL || "";

  useEffect(() => {
    const setOrigin = (url: string) => {
      try {
        const u = new URL(url);
        setParentOrigin(u.origin); // ✅ Only base/origin (protocol + domain + port)
      } catch {
        setParentOrigin(url);
      }
    };

    try {
      // Case 1: Same-origin iframe
      if (window.parent !== window) {
        setOrigin(window.parent.location.href);
      } else {
        setOrigin(window.location.href);
      }
    } catch (err) {
      // Case 2: Cross-origin iframe → fallback
      if (document.referrer) {
        setOrigin(document.referrer);
      } else {
        setOrigin(window.location.href);
      }
    }

    // Case 3: Listen for postMessage (if parent sends its URL)
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.parentUrl) {
        setOrigin(event.data.parentUrl);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (parentOrigin === appURL) {
    return '';
  }

  return parentOrigin;
}
