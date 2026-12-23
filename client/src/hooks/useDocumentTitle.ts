import { useEffect } from "react";

const SITE = "Mubashir Rasool";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${SITE}`
      : `${SITE} | Data Science & ML Enthusiast`;
  }, [title]);
}