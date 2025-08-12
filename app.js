const reactHeading = React.createElement("h1", {id:"heading"}, "Hello World from React");
        
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(reactHeading);

// Making child tags in react
// createElement -> (tag,attribute,children)

const parent = React.createElement("div", {id:"parent"},[
    React.createElement("div", {id:"child1"}, [
        React.createElement("h1",{},"I am H1"),
        React.createElement("h2",{},"I am H2"),
    ]),
    React.createElement("div", {id:"child2"}, [
        React.createElement("h1",{},"I am h1"),
        React.createElement("h2",{},"I am h2"),
    ])
])

// ReactElement(Object) => HTML(Browser Understands)

root.render(parent);