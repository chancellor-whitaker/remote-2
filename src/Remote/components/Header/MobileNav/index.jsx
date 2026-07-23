import { useState } from "react";

import { NavOpened } from "./NavOpened";
import { Nav } from "./Nav";

/**
 * Coordinates the collapsed and expanded mobile navigation states.
 *
 * Only one of {@link Nav} and {@link NavOpened} is visible at a time.
 *
 * @returns {import("react").ReactElement} The responsive mobile navigation pair.
 */
export const MobileNav = () => {
  const [opened, setOpened] = useState(false);

  const open = () => setOpened(true);

  const close = () => setOpened(false);

  return (
    <>
      <Nav hidden={opened} toggle={open}></Nav>
      <NavOpened hidden={!opened} toggle={close}></NavOpened>
    </>
  );
};
