import { useCallback, useEffect, useState, useRef, memo } from "react";

// fix ...rest not working
// * option to sort search results or remove filtered out search results
// * add option to keep label vs label switching to selections
// * option to show pill of selected/options like factbook
// * include header label & selected options (like factbook top dropdowns)
// when sorting search results, show highlighting (like factbook)
// * handle many selected options (how to label?)
// float selected to top (after it has been closed)
// tooltip (like ? mark icon on factbook)

/**
 * Builds highlighted option labels for the dropdown search field.
 *
 * @param {object} settings - Search configuration.
 * @param {boolean} settings.sortSearchResults - Floats matching options ahead of nonmatches.
 * @param {string} settings.searchValue - Current case-sensitive search text.
 * @param {string[]} settings.options - Available option labels.
 * @returns {import("react").ReactNode[][]} Highlighted label fragments in option order.
 */
const generateSearchResults = ({ sortSearchResults, searchValue, options }) => {
  const quantifyMatch = (option) => (option.includes(searchValue) ? 1 : 0);

  const searchResults = sortSearchResults
    ? [...options].sort((a, b) => quantifyMatch(b) - quantifyMatch(a))
    : options.filter((option) => quantifyMatch(option));

  const matches = searchResults.map((result) => result.split(searchValue));

  return matches.map((array) => {
    const arr = array
      .map((item, index) => [
        <span key={`${item}-${index}`}>{item}</span>,
        <span key={`${searchValue}-${index}`} className="bg-warning">
          {searchValue}
        </span>,
      ])
      .flat();

    return arr.slice(0, arr.length - 1);
  });
};

/**
 * Searchable single- or multi-select dropdown.
 *
 * Selection state is controlled by the parent through `selected` and
 * `handleChange`. In multiple mode, an “All” row is included whenever more
 * than one option is available.
 *
 * @type {import("react").NamedExoticComponent<{
 *   handleChange?: (option: string|undefined, wasSelected: boolean) => void,
 *   sortSearchResults?: boolean,
 *   selected?: Set<string>,
 *   showSelected?: boolean,
 *   showFraction?: boolean,
 *   ellipsisAfter?: number,
 *   showLabel?: boolean,
 *   multiple?: boolean,
 *   label?: import("react").ReactNode,
 *   options?: string[]
 * }>}
 *
 * @example
 * <Dropdown
 *   label="Campus"
 *   options={["Main", "Online"]}
 *   selected={selectedCampuses}
 *   handleChange={handleCampusChange}
 *   multiple
 *   showSelected
 * />
 */
export const Dropdown = memo(
  ({
    handleChange = (...params) => params,
    sortSearchResults = false,
    selected = new Set(),
    showSelected = false,
    showFraction = false,
    ellipsisAfter = 4,
    showLabel = true,
    multiple = false,
    label = "Label",
    options = [],
    ...rest
  }) => {
    const [searchValue, setSearchValue] = useState("");

    const multipleSelectable = multiple && options.length > 1;

    const allSelected = options.length === selected.size;

    const badge = showFraction && (
      <span className="badge rounded-pill text-bg-primary d-flex align-items-center">
        {`${selected.size}/${options.length}`}
      </span>
    );

    const onSingleClicked = (option) => handleChange(option, selected.has(option));

    const onAllClicked = () => handleChange(undefined, allSelected);

    const searchResults = generateSearchResults({
      sortSearchResults,
      searchValue,
      options,
    });

    const listSelected = () => {
      if (selected.size === 0) return "(Nothing selected)";

      if (allSelected) return "(All selected)";

      if (selected.size > ellipsisAfter) {
        return [...[...selected].slice(0, ellipsisAfter - 1), "...", `(${selected.size})`].join(", ");
      }

      return [...selected].join(", ");
    };

    const buttonText = (
      <>
        {showLabel && <div className="small">{label}</div>}
        {showSelected && <div>{listSelected()}</div>}
      </>
    );

    return (
      <Popover {...rest}>
        <DropdownButton>
          <div className="d-flex align-items-center gap-2">
            <div className="d-flex flex-column text-start">{buttonText}</div>
            <div className="dropdown-toggle d-flex"></div>
          </div>
        </DropdownButton>
        <DropdownMenu className="pt-0 rounded-3 shadow overflow-hidden">
          <Search handleChange={setSearchValue} value={searchValue}></Search>
          {multipleSelectable && (
            <DropdownItem onClick={onAllClicked} active={allSelected} checkbox={multiple}>
              <div className="d-flex justify-content-between flex-fill">
                All
                {badge}
              </div>
            </DropdownItem>
          )}
          {options.map((option, index) => (
            <DropdownItem
              onClick={() => onSingleClicked(option)}
              active={selected.has(option)}
              checkbox={multiple}
              key={option}
            >
              <div>{searchResults[index]}</div>
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Popover>
    );
  },
);

/** Stable component name shown by React DevTools and TypeDoc. */
Dropdown.displayName = "Dropdown";

const DropdownButton = ({
  children = "Dropdown button",
  variant = "secondary",
  type = "button",
  as = "button",
  className,
  ...rest
}) => {
  const defaultClassName = `btn btn-${variant}`;

  const classes = [defaultClassName, className].filter((value) => value).join(" ");

  const As = as;

  return (
    <As className={classes} type={type} {...rest}>
      {children}
    </As>
  );
};

const DropdownMenu = ({ className, as = "ul", children, ...rest }) => {
  const defaultClassName = "dropdown-menu show";

  const classes = [defaultClassName, className].filter((value) => value).join(" ");

  const As = as;

  const listItems = [children].flat().map((child, index) => <li key={index}>{child}</li>);

  return (
    <As className={classes} {...rest}>
      {listItems}
    </As>
  );
};

const Square = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="bi bi-square"
      fill="currentColor"
      viewBox="0 0 16 16"
      height={16}
      width={16}
      {...props}
    >
      <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
    </svg>
  );
};

const CheckSquare = (props) => {
  return (
    <svg
      className="bi bi-check-square-fill"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 16 16"
      height={16}
      width={16}
      {...props}
    >
      <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z" />
    </svg>
  );
};

const DropdownItem = ({
  children = "Action",
  type = "button",
  as = "button",
  className,
  checkbox,
  active,
  ...rest
}) => {
  const defaultClassName = "dropdown-item";

  const iconClassName = "dropdown-item d-flex gap-2 align-items-center";

  const classes = [checkbox ? iconClassName : defaultClassName, className, !checkbox && active ? "active" : null]
    .filter((value) => value)
    .join(" ");

  const As = as;

  const box = active ? (
    <CheckSquare className="text-primary"></CheckSquare>
  ) : (
    <Square className="text-primary"></Square>
  );

  return (
    <As className={classes} type={type} {...rest}>
      {checkbox && box}
      {children}
    </As>
  );
};

const Search = ({ handleChange: setValue, value = "", ...rest }) => {
  const onChange = (e) => setValue(e.target.value);

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };

  return (
    <form className="p-2 mb-2 bg-body-tertiary border-bottom" {...rest}>
      <input
        placeholder="Type to filter..."
        onKeyDown={handleKeyDown}
        className="form-control"
        autoComplete="false"
        onChange={onChange}
        type="search"
        value={value}
      />
    </form>
  );
};

const Popover = ({ children }) => {
  const { popover, isOpen, open } = usePopover();

  const [trigger, content] = [children].flat();

  return (
    <div style={{ position: "relative", width: "fit-content" }} onClickCapture={open}>
      {trigger}
      {isOpen && (
        <div style={{ position: "absolute", zIndex: 1000 }} ref={popover}>
          {content}
        </div>
      )}
    </div>
  );
};

/**
 * Manages open state and outside-click dismissal for the internal dropdown popover.
 *
 * @returns {{popover: import("react").RefObject<HTMLElement|null>, isOpen: boolean, open: () => void}} Popover state and controls.
 */
const usePopover = () => {
  const popover = useRef();

  const [isOpen, toggle] = useState(false);

  const open = useCallback(() => toggle(true), []);

  const close = useCallback(() => toggle(false), []);

  useClickOutside(popover, close);

  return { popover, isOpen, open };
};

/**
 * Invokes a handler after a completed click begins and ends outside an element.
 *
 * Tracking the pointer start prevents clicks that begin inside the popover and
 * finish outside from closing it unexpectedly.
 *
 * @param {import("react").RefObject<HTMLElement|null>} ref - Element considered inside.
 * @param {(event: MouseEvent) => void} handler - Callback for confirmed outside clicks.
 * @returns {void}
 */
const useClickOutside = (ref, handler) => {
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
