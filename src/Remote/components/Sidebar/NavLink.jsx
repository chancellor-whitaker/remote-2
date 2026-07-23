/**
 * Renders a styled link used in sidebar navigation lists.
 *
 * The root element can be replaced through `as`; additional props are forwarded
 * to that element. The default child content is an example icon and label.
 *
 * @param {object} props - Link content and presentation.
 * @param {import("react").ReactNode} [props.children] - Link label or custom content.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {string} [props.href="#"] - Destination passed to the root element.
 * @param {string|import("react").ElementType} [props.as="a"] - Root element or component.
 * @returns {import("react").ReactElement} A styled sidebar navigation item.
 */
export const NavLink = ({
  children = (
    <>
      <svg className="bi">
        <use xlinkHref="#file-earmark" />
      </svg>
      Orders
    </>
  ),
  className = "",
  href = "#",
  as = "a",
  ...rest
}) => {
  const As = as;

  const entireClassName = [
    "ms-3 font-size-small nav-link lh-sm d-flex align-items-center gap-2 text-primary",
    className,
  ]
    .filter((element) => element)
    .join(" ");

  return (
    <As className={entireClassName} href={href} {...rest}>
      {children}
    </As>
  );
};
