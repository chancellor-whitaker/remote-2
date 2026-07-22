import ReactDOM from "react-dom/client";
import React from "react";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App></App>
  </React.StrictMode>,
);

// simplest instructions to append to wrapper component
// 1. import component into src/Remote/index.jsx file
// 2. set Wrapper.YourComponent = YourComponent
// 3. run npm run build
// the wrapper/remote.cjs file should now be updated to include your component appended to the wrapper
// you can append helper functions and custom hooks to the wrapper as well
// be sure not to overwrite an existing item appended to the wrapper (keep names unique)

// caveats
// 1. styled-jsx is required to prevent css file from getting produced in build
// refer to src/Remote/styles to see how to import css files as raw strings and then place into styled-jsx style tag
// 2. if your component requires deps not already included in this repo, install them
