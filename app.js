
const parent = React.createElement("div", { id: "parent" },
[React.createElement(
        "div", { id: "child" },[
        React.createElement("h1", {}, "This is h1 tag bro"),
        React.createElement("h2", {}, "This is h2 tag sis"),
        React.createElement("h3", {}, "this is h3 baby")]
    ),
React.createElement(
        "div", { id: "child2" },[
        React.createElement("h1", {}, "This is h1 tag bro"),
        React.createElement("h2", {}, "This is h2 tag sis"),
        React.createElement("h3", {}, "this is h3 baby")]
    )]
    
)
    


const heading = React.createElement("h1", { id: "heading" }, "Hello React World")
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(parent);
