"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function BodyClass() {
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.toggle("page-home", pathname === "/");
    document.body.classList.toggle("page-contact", pathname === "/contact");
    return () => {
      document.body.classList.remove("page-home", "page-contact");
    };
  }, [pathname]);

  return null;
}
