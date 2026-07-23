import { defaultProps } from "./defaultProps";

/**
 * Renders the configurable main-content stack used by {@link Wrapper}.
 *
 * The component can render any HTML or React element through `as`. By default,
 * it applies Bootstrap vertical-stack and gap classes and uses a renderer that
 * places an optional heading and toolbar above the content.
 *
 * @param {object} props - Dashboard presentation options.
 * @param {import("react").ReactNode} [props.children] - Content displayed in the dashboard.
 * @param {(parts: {children: import("react").ReactNode, toolbar: import("react").ReactNode, heading: import("react").ReactNode}) => import("react").ReactNode} [props.renderer] - Arranges the dashboard regions.
 * @param {import("react").ReactNode} [props.toolbar] - Controls displayed beside the heading.
 * @param {import("react").ReactNode} [props.heading] - Heading displayed above the content.
 * @param {boolean} [props.vstack=true] - Enables Bootstrap's `vstack` class.
 * @param {number} [props.gap=4] - Bootstrap gap scale from `gap-0` through the supported project values.
 * @param {string|import("react").ElementType} [props.as="div"] - Root element or component.
 * @param {string} [props.className] - Additional root CSS classes.
 * @returns {import("react").ReactElement} The rendered dashboard container.
 */
export const Dashboard = ({
  className = defaultProps.className,
  children = defaultProps.children,
  renderer = defaultProps.renderer,
  toolbar = defaultProps.toolbar,
  heading = defaultProps.heading,
  vstack = defaultProps.vstack,
  gap = defaultProps.gap,
  as = defaultProps.as,
  ...rest
}) => {
  const As = as;

  const entireClassName = [vstack ? "vstack" : "", `gap-${gap}`, className].filter((element) => element).join(" ");

  const stack = renderer({ children, toolbar, heading });

  return (
    <As className={entireClassName} {...rest}>
      {stack}
    </As>
  );
};
