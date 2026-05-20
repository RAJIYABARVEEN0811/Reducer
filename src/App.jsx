/*import Button from "./components/task/Button";
import Header from "./components/task/Header";
import Footer from "./components/task/Footer";
import Layout from "./components/task/Layout";
import UserCard from "./components/task/UserCard";
function App() {

  const handleClick = () => {
    alert("Button Clicked!");
  };

  return (

    <Layout>

      <Header title="React Task" />

      <div>

        <Button
          label="Click Me"
          onClick={handleClick}
        />

        <UserCard
          name="John"
          age="22"
        />

        <UserCard
          name="Alice"
          age="20"
        />

      </div>

      <Footer text="2026 deseved " />

    </Layout>

  );

}

export default App;

import StateTask from "./Task37/State";

function App() {

  return (
    <StateTask />
  );

}

export default App;*/


// App.jsx

/*import { useState } from "react";
import "./App.css";
function App() {
  const productsData = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Headphones" },
    { id: 4, name: "Keyboard" }
  ];
  const [search, setSearch] = useState("");
  const [hoveredId, setHoveredId] = useState(null);
  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
  return (

    <div className="container">

      <h1>Product List</h1>
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {
        filteredProducts.length > 0 ? (

          <ul>
            {
              filteredProducts.map((product) => (

                <li
                  key={product.id}

                  className={
                    hoveredId === product.id
                      ? "hover-item"
                      : ""
                  }

                  onMouseEnter={() => setHoveredId(product.id)}

                  onMouseLeave={() => setHoveredId(null)}
                >
             {product.name}

                </li>

              ))
            }

          </ul>

        ) : (

          <p>No products available</p>

      )
      }
    </div>
  );
}
export default App;




import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./ReactRouter/Home";
import About from "./ReactRouter/About";
import Contact from "./ReactRouter/Contact";

function App() {

  return (

    <BrowserRouter>

      
      <nav>

        <Link to="/">Home</Link>

        <br /><br />

        <Link to="/about">About</Link>

        <br /><br />

        <Link to="/contact">Contact</Link>

      </nav>

      <hr />

    
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;

import Heading from "./Tailwind/Heading";

function App() {
  return <Heading />;
}

export default App; */

import ReducerTask from "./ReducerTask";

function App() {

  return <ReducerTask />;

}

export default App;