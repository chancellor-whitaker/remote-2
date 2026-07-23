import { styles } from ".";

/**
 * Injects the remote application's compiled global styles around page content.
 *
 * @param {object} props - Styled page content.
 * @param {import("react").ReactNode} props.children - Content rendered after the global style element.
 * @returns {import("react").ReactElement} Global styles followed by the supplied children.
 */
export const Body = ({ children }) => {
  return (
    <>
      <style global jsx>
        {styles}
      </style>
      {children}
    </>
  );
};
