import { useEffect, useRef } from "react";

// When a new screen appears, go to the top of the page and move keyboard focus
// to one element, so keyboard and screen reader users start in the right place.
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, []);

  return ref;
}
