import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement(
      "div",
      { id: "child" },
      [
        React.createElement("h1", {}, "This is h1 tag bro"),
        React.createElement("h2", {}, "This is h2 tag sis"),
        React.createElement("h3", {}, "this is h3 baby"),
      ]
    ),
    React.createElement(
      "div",
      { id: "child2" },
      [
        React.createElement("h1", {}, "This is h1 tag bro"),
        React.createElement("h2", {}, "This is h2 tag sis"),
        React.createElement("h3", {}, "this is h3 baby"),
      ]
    ),
  ]
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
