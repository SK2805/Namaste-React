import ColorName from "color-name";
import React from "react";
import ReactDOM from "react-dom/client";

// React Element
//const heading1 = React.createElement("h1",{id: "heading"},"Namaste React");

// react heading using JSX
// const heading = (
//     <h1 className="head" tabIndex="5">
//         Namaste React using JSX
//     </h1>
// );
// console.log(heading);

// const title = ( // React Element
//     <h1 className="head" tabIndex="5">
//         Namaste React using JSX
//     </h1>
// );

// // React Functional Components
// const HeadingComponent = () => {
//     return <h1 className="heading">React FUnctional Components</h1>
// };




// // Component Composition
// const HeadingComponent2 = () => (
//     <div id="container">
//         {/* Putting react element in JSX */}
//         {title}         
//         <h2>{100+200}</h2>
//         <h1 className="heading">React FUnctional Components</h1>
//     </div>
// );

// const root = ReactDOM.createRoot(document.getElementById("root"));

// // root.render(heading);
// root.render(<HeadingComponent2 />);


const Header = () => {
    return (
        <div className="header">
            <div className="title">
                <h3>World Peas</h3>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Shop</li>
                    <li>Newstand</li>
                    <li>Who we are</li>
                    <li>MyProfile</li>
                    <li>Basket</li>
                </ul>
            </div>
        </div>
    );
};

const Card = ({name,pricePer,totalPrice,image}) => {
    return (
        <div className="card">
                <div className="card1">
                    <img src={image} alt={name}/>
                    <div className="card1-info">
                        <h4>{name}</h4>
                        <p className="price-per">{pricePer} /lb</p>
                        <div className="quantity">
                            <button>1 lb</button>
                        </div>
                    </div>
                    <div className="card1-price">
                        <h4>{totalPrice}</h4>
                    </div>
                </div>
        </div>
    );
};

const Summary = () => {
    return (
        <div className="summary">
            <h4>Summary</h4>
            <div className="calculation">
                <h5>Subtotal</h5>
                <h5>$5.99</h5>
            </div>
            <div className="calculation">
                <h5>Shipping</h5>
                <h5>$1.99</h5>
            </div>
            <div className="calculation">
                <h5>Total</h5>
                <h5>$7.98</h5>
            </div>
        </div>
    );
};

const Body = () => {
    return (
        <div className="body">
            <div className="basketbuy">
                <h1>Basket</h1>
            </div>
            <div className="container">
                <div>
                    <Card
                        name="Tomato"
                        pricePerLb="$5.99"
                        totalPrice="$5.99"
                        image="https://imgs.search.brave.com/izTEyJzIyGOn-F5I0tz55QTW32dD_OKJzvxH7XmKmS0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ1/MDU3NjAwNS9waG90/by90b21hdG8taXNv/bGF0ZWQtdG9tYXRv/LW9uLXdoaXRlLWJh/Y2tncm91bmQtcGVy/ZmVjdC1yZXRvdWNo/ZWQtdG9tYXRvZS1z/aWRlLXZpZXctd2l0/aC1jbGlwcGluZy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bGtRYV9ycGFLcGMt/RUxSUkdvYllWSkgt/ZU1KMGV3OUJja0Nx/YXZrU1RBMD0"
                    />
                    <Card
                        name="Tomato"
                        pricePerLb="$5.99"
                        totalPrice="$5.99"
                        image="https://imgs.search.brave.com/izTEyJzIyGOn-F5I0tz55QTW32dD_OKJzvxH7XmKmS0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ1/MDU3NjAwNS9waG90/by90b21hdG8taXNv/bGF0ZWQtdG9tYXRv/LW9uLXdoaXRlLWJh/Y2tncm91bmQtcGVy/ZmVjdC1yZXRvdWNo/ZWQtdG9tYXRvZS1z/aWRlLXZpZXctd2l0/aC1jbGlwcGluZy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bGtRYV9ycGFLcGMt/RUxSUkdvYllWSkgt/ZU1KMGV3OUJja0Nx/YXZrU1RBMD0"
                    />
                </div>
                <Summary />
            </div>
        </div>
    );
};

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Body />
        </div>
    );
};


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);