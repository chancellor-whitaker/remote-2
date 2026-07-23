/**
 * Public application shell for remote EKU pages.
 *
 * The module combines the shared header, dashboard content area, sidebar,
 * footer, global styles, and a small collection of convenience utilities.
 *
 * @module
 */
import { HelmetProvider as Html, Helmet as Head } from "react-helmet-async";
// included so legacy apps operate normally (dropdowns & other bs components were using bs js)
// import "bootstrap/dist/js/bootstrap.bundle.min";

import { Dashboard } from "./components/Dashboard";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Body } from "./styles/Body";

/**
 * Reports whether the current URL contains a `test` path segment.
 *
 * The wrapper uses this flag to add a dark testing treatment to the main
 * content area. This helper is browser-only because it reads `window.location`.
 *
 * @returns {boolean} `true` when the page URL includes a `test` segment.
 */
const areTesting = () =>
  window.location.href.toLowerCase().split("/").includes("test");

// if localhost, above function is fine
// otherwise, look for "https://irserver2.eku.edu/Apps/DataPage/TEST"

/**
 * Renders the complete remote-page layout.
 *
 * Default header, sidebar, and footer components are supplied when the
 * corresponding prop is omitted. Passing `null` or `false` explicitly
 * suppresses that region. Remaining props are forwarded to {@link Dashboard}.
 *
 * @param {object} props - Layout and dashboard configuration.
 * @param {import("react").ReactNode} [props.children] - Main dashboard content.
 * @param {import("react").ReactNode} [props.header] - Custom header; omit to use {@link Header}.
 * @param {import("react").ReactNode} [props.sidebar] - Custom sidebar; omit to use {@link Sidebar}.
 * @param {import("react").ReactNode} [props.footer] - Custom footer; omit to use {@link Footer}.
 * @param {string} [props.className] - Additional class name for the dashboard container.
 * @param {string|import("react").ElementType} [props.as="div"] - Element used by the dashboard container.
 * @param {boolean} [props.vstack=true] - Enables Bootstrap's vertical-stack class.
 * @param {number} [props.gap=4] - Bootstrap stack gap value.
 * @param {import("react").ReactNode} [props.heading] - Optional dashboard heading.
 * @param {import("react").ReactNode} [props.toolbar] - Optional dashboard toolbar.
 * @param {(parts: {children: import("react").ReactNode, toolbar: import("react").ReactNode, heading: import("react").ReactNode}) => import("react").ReactNode} [props.renderer] - Custom function that arranges heading, toolbar, and children.
 * @returns {import("react").ReactElement} The composed application shell.
 *
 * @example
 * <Wrapper heading="Enrollment overview">
 *   <EnrollmentTable />
 * </Wrapper>
 */
export const Wrapper = (props) => {
  const header = "header" in props ? props.header : <Header></Header>;

  const footer = "footer" in props ? props.footer : <Footer></Footer>;

  const sidebar = "sidebar" in props ? props.sidebar : <Sidebar></Sidebar>;

  return (
    <Html>
      <Head>
        <link
          href="https://irserver2.eku.edu/libraries/favicons/apple-touch-icon.png"
          rel="apple-touch-icon"
          sizes="180x180"
        ></link>
        <link
          href="https://irserver2.eku.edu/libraries/favicons/favicon-32x32.png"
          type="image/png"
          sizes="32x32"
          rel="icon"
        ></link>
        <link
          href="https://irserver2.eku.edu/libraries/favicons/favicon-16x16.png"
          type="image/png"
          sizes="16x16"
          rel="icon"
        ></link>
        <link
          href="https://irserver2.eku.edu/libraries/favicons/manifest.json"
          rel="manifest"
        ></link>
        <link
          href="https://irserver2.eku.edu/libraries/favicons/safari-pinned-tab.svg"
          color="#5bbad5"
          rel="mask-icon"
        ></link>
        <meta name="msapplication-TileColor" content="#da532c"></meta>
        <meta name="theme-color" content="#ffffff"></meta>
      </Head>
      <Body>
        {header}
        <div className="container-fluid">
          <div className="row">
            <main
              className={`col-md-9 ms-sm-auto col-lg-10 px-md-4 py-3${areTesting() ? " text-bg-dark" : ""}`}
            >
              <Dashboard {...props}></Dashboard>
            </main>
            {sidebar}
          </div>
        </div>
        {footer}
      </Body>
    </Html>
  );
};

/** Shared desktop and mobile header used when `header` is omitted. */
Wrapper.Header = Header;

/** Shared institutional footer used when `footer` is omitted. */
Wrapper.Footer = Footer;

/** Remote-data sidebar used when `sidebar` is omitted. */
Wrapper.Sidebar = Sidebar;

/**
 * Adds any number of numeric values.
 *
 * Exposed as `Wrapper.utils.helpers.sum` for consumers that need the same
 * lightweight helper without importing another module.
 *
 * @param {...number} numbers - Values to add.
 * @returns {number} The sum of all supplied values, or `0` when none are supplied.
 */
const sum = (...numbers) =>
  numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0); // The '0' is the initial value for the accumulator

/** Convenience hooks and helpers exposed for remote-component consumers. */
Wrapper.utils = { hooks: { useData }, helpers: { sum } };

/**
 * Displays a Bootstrap loading spinner.
 *
 * Exposed as `Wrapper.Spinner`. The component supports border and grow styles,
 * an optional Bootstrap text-color variant, and a small-size modifier.
 *
 * @param {object} props - Spinner options and forwarded element attributes.
 * @param {import("react").ReactNode} [props.children] - Accessible loading label or custom content.
 * @param {string} [props.role="status"] - ARIA role applied to the spinner.
 * @param {string} [props.colorVariant] - Bootstrap text-color suffix, such as `primary`.
 * @param {string|import("react").ElementType} [props.as="div"] - Element used for the spinner.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {boolean} [props.grow=false] - Uses `spinner-grow` instead of `spinner-border`.
 * @param {boolean} [props.sm=false] - Applies the Bootstrap small spinner class.
 * @returns {import("react").ReactElement} A configured spinner element.
 */
const Spinner = ({
  children = <span className="visually-hidden">Loading...</span>,
  role = "status",
  colorVariant,
  as = "div",
  className,
  grow,
  sm,
  ...rest
}) => {
  const As = as;

  const spinnerClass = grow ? "spinner-grow" : "spinner-border";

  const sizeClass = sm ? `${spinnerClass}-sm` : "";

  const colorClass = colorVariant ? `text-${colorVariant}` : "";

  const classNames = [spinnerClass, sizeClass, colorClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <As {...rest} className={classNames} role={role}>
      {children}
    </As>
  );
};

/** Bootstrap spinner component exposed as part of the wrapper API. */
Wrapper.Spinner = Spinner;

export default Wrapper;

import { useEffect, useState } from "react";

/**
 * Fetches JSON data from a URL and ignores late responses after cleanup.
 *
 * Exposed as `Wrapper.utils.hooks.useData`. The initial value is `null`, and
 * failed requests remain the responsibility of the consuming component.
 *
 * @template T
 * @param {string|URL|null|undefined} url - JSON endpoint to request.
 * @returns {T|null} The parsed response data, or `null` before loading completes.
 */
function useData(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    if (url) {
      let ignore = false;
      fetch(url)
        .then((response) => response.json())
        .then((json) => {
          if (!ignore) {
            setData(json);
          }
        });
      return () => {
        ignore = true;
      };
    }
  }, [url]);
  return data;
}
