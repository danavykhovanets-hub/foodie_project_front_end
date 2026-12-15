const RETURN_TO_PARAM = "returnTo";

export const buildLoginRedirectUrl = (destination: string): string => {
  const safeDestination = getSafeReturnTo(destination);

  if (safeDestination === "/") return "/";

  const params = new URLSearchParams({
    [RETURN_TO_PARAM]: safeDestination,
  });

  return `/?${params.toString()}`;
};

export const getSafeReturnTo = (destination: string = "/"): string => {
  if (
    !destination.startsWith("/") ||
    destination.startsWith("//") ||
    destination.includes("\\")
  ) {
    return "/";
  }

  try {
    const url = new URL(destination, window.location.origin);

    if (url.origin !== window.location.origin) return "/";

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/";
  }
};
