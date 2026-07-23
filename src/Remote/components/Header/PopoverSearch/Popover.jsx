import React, { useCallback, useState, useRef } from "react";

import { useClickOutside } from "./useClickOutside";

/**
 * Displays a trigger and dismissible popover content as a two-child pair.
 *
 * The first child is always visible and opens the popover. The second child is
 * rendered to the right while open. Clicking outside closes the content.
 *
 * @param {object} props - Popover content.
 * @param {[import("react").ReactNode, import("react").ReactNode]} props.children - Trigger followed by popover panel.
 * @returns {import("react").ReactElement} The trigger and conditional panel.
 */
export const Popover = ({ children }) => {
  const popover = useRef();
  const [isOpen, toggle] = useState(false);

  const close = useCallback(() => toggle(false), []);
  useClickOutside(popover, close);

  return (
    <div style={{ position: "relative" }}>
      <div onClickCapture={() => toggle(true)} style={{ width: "fit-content" }}>
        {children[0]}
      </div>
      {isOpen && (
        <div style={{ position: "absolute", right: 0 }} ref={popover}>
          {children[1]}
        </div>
      )}
    </div>
  );
};
