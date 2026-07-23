import { SearchButton } from "./SearchButton";
import { SearchBar } from "./SearchBar";
import { Popover } from "./Popover";

/**
 * Combines {@link SearchButton}, {@link SearchBar}, and {@link Popover} into the desktop search control.
 *
 * @returns {import("react").ReactElement} The complete popover search interface.
 */
export const PopoverSearch = () => {
  return (
    <>
      {/* Search Button and Search Bar */}
      <Popover>
        {/* Search Icon Button */}
        <SearchButton></SearchButton>
        {/* Toggleable Wider Search Bar */}
        <SearchBar></SearchBar>
      </Popover>
    </>
  );
};
