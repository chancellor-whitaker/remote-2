import { useEffect } from "react";

/**
 * Calls a handler when a click starts and finishes outside the referenced element.
 *
 * Separate start tracking avoids closing the popover when a pointer gesture
 * begins inside the element and ends outside it.
 *
 * @param {import("react").RefObject<HTMLElement|null>} ref - Element considered inside the interaction boundary.
 * @param {(event: MouseEvent) => void} handler - Callback invoked for confirmed outside clicks.
 * @returns {void}
 */
export const useClickOutside = (ref, handler) => {
  useEffect(() => {
    let startedInside = false;
    let startedWhenMounted = false;

    const listener = (event) => {
      // Do nothing if `mousedown` or `touchstart` started inside ref element
      if (startedInside || !startedWhenMounted) return;
      // Do nothing if clicking ref's element or descendent elements
      if (!ref.current || ref.current.contains(event.target)) return;

      handler(event);
    };

    const validateEventStart = (event) => {
      startedWhenMounted = ref.current;
      startedInside = ref.current && ref.current.contains(event.target);
    };

    document.addEventListener("mousedown", validateEventStart);
    document.addEventListener("touchstart", validateEventStart);
    document.addEventListener("click", listener);

    return () => {
      document.removeEventListener("mousedown", validateEventStart);
      document.removeEventListener("touchstart", validateEventStart);
      document.removeEventListener("click", listener);
    };
  }, [ref, handler]);
};
