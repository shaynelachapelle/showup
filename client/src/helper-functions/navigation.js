// Author: Shayne Lachapelle
import { useNavigate } from "react-router-dom";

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
