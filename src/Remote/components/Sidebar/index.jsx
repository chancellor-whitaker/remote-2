import { useData } from "../../../resources/hooks/useData";
import { NavLink } from "./NavLink";

/**
 * Loads and renders the remote sidebar navigation definition.
 *
 * Each server-provided section contains a heading and a list of `{label, href}`
 * items. Nothing is rendered for the list body until the JSON request resolves.
 *
 * @returns {import("react").ReactElement} The page sidebar and its navigation groups.
 */
export const Sidebar = () => {
  const lists = useData("https://www.irserver2.eku.edu/Libraries/json/sidebar.json");

  return (
    <div className="sidebar col-md-3 col-lg-2 p-0 bg-body-tertiary material-shadow-lg">
      <div aria-labelledby="sidebarMenuLabel" className="bg-body-tertiary" id="sidebarMenu" tabIndex={-1}>
        <div className="offcanvas-body d-md-flex flex-column p-0 py-lg-3 overflow-y-auto">
          <div className="vstack gap-3">
            {lists?.map(({ heading, items }) => (
              <div key={heading}>
                <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-2 mb-1 text-body-secondary text-uppercase">
                  <span>{heading}</span>
                </h6>
                <ul className="nav flex-column">
                  {items.map(({ label, href }) => (
                    <li className="nav-item" key={label}>
                      <NavLink href={href}>{label}</NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
