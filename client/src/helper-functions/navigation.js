// Author: Shayne Lachapelle
import { useNavigate, useSearchParams } from "react-router-dom";

// For back arrows: goes back one page if the previous page is on Showup.
// If the visitor arrived straight on this page (shared link, new tab, after a redirect),
// it goes to `fallback` instead, so the arrow never leaves the site.
// React Router numbers the history entries it creates in history.state.idx; 0 is the first page.
export function useGoBack(fallback) {
  const navigate = useNavigate();

  return () => {
    if ((window.history.state?.idx ?? 0) > 0) {
      navigate(-1);
    } else {
      navigate(fallback, { replace: true });
    }
  };
}

// Like useState, but the value lives in the address (e.g. ?page=2), so going Back to the
// page or reloading it keeps the selected tab or page number.
// Changes replace the current history entry, so switching tabs doesn't add Back steps.
export function useSearchParam(key, defaultValue) {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(key) ?? defaultValue;

  function setValue(next) {
    setSearchParams(
      (current) => {
        const params = new URLSearchParams(current);
        // leave the default out of the address to keep it short
        if (String(next) === String(defaultValue)) params.delete(key);
        else params.set(key, next);
        return params;
      },
      { replace: true },
    );
  }

  return [value, setValue];
}
