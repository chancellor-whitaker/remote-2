import { HelmetProvider as Html, Helmet as Head } from "react-helmet-async";
// included so legacy apps operate normally (dropdowns & other bs components were using bs js)
// import "bootstrap/dist/js/bootstrap.bundle.min";

import { Dashboard } from "./components/Dashboard";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Body } from "./styles/Body";

const areTesting = () =>
  window.location.href.toLowerCase().split("/").includes("test");

// if localhost, above function is fine
// otherwise, look for "https://irserver2.eku.edu/Apps/DataPage/TEST"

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

Wrapper.Header = Header;

Wrapper.Footer = Footer;

Wrapper.Sidebar = Sidebar;

// The most common way to sum an array
const sum = (...numbers) =>
  numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0); // The '0' is the initial value for the accumulator

Wrapper.utils = { hooks: { useData }, helpers: { sum } };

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

Wrapper.Spinner = Spinner;

export default Wrapper;

import { useEffect, useState } from "react";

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
