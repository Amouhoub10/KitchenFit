import { useEffect, useState } from "react";

export type SpaLocation = {
  pathname: string;
  hash: string;
};

function normalizePathname(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

function readLocation(): SpaLocation {
  if (typeof window === "undefined") {
    return { pathname: "/", hash: "" };
  }

  return {
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  };
}

export function useSpaRouter() {
  const [location, setLocation] = useState<SpaLocation>(readLocation);

  useEffect(() => {
    const onPopState = () => setLocation(readLocation());

    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onPopState);
    };
  }, []);

  const navigate = (to: string, options?: { replace?: boolean }) => {
    const nextUrl = new URL(to, window.location.origin);
    const nextLocation = {
      pathname: normalizePathname(nextUrl.pathname),
      hash: nextUrl.hash,
    };

    const nextState = options?.replace ? window.history.replaceState : window.history.pushState;
    nextState.call(window.history, {}, "", `${nextLocation.pathname}${nextLocation.hash}`);
    setLocation(nextLocation);
  };

  return {
    location,
    pathname: location.pathname,
    hash: location.hash,
    navigate,
    isHome: location.pathname === "/",
    isCustomOrderPage: location.pathname === "/custom-order",
  };
}
