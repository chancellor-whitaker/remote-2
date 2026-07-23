import bootstrapStyles from "bootstrap/dist/css/bootstrap.min.css?raw";

import indexStyles from "./index.css?raw";

/**
 * Combined Bootstrap and application-specific CSS used by {@link Body}.
 *
 * Both stylesheets are imported as raw text so the remote component can inject
 * them into its host page without requiring a separate CSS bundle.
 *
 * @type {string}
 */
export const styles = bootstrapStyles + indexStyles;
