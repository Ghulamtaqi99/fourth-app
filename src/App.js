import React from "react";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import "./App.css"
function App() {
  return (
    <Router>
      <div className="navbar">
        <h2 className="heading1">Nawab Resturant</h2>
        <nav>
          <ul className="list-tag">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/contect">Contect</Link></li>
          </ul>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/menu" element={<Menu/>}/>
        <Route path="/contect" element={<Contect/>}/>
      </Routes>
      <footer className="footer">
        <p>@ 2025 Cafe-Nawab. All Rights Reserved.</p>
      </footer>
    </Router>
  );
}
function Home() {
  return (
    <div className="Home-page">
      <section className="hero animation">
        <h1 className="Heading-home">Wellcome Nawab Restaurant</h1>
        <p className="typing">Best Test on Nawab Foot BBQ</p>
        <button className="btn-order">Order Now</button>
      </section>
      <div className="product">
      <section className="product-name">
        <h2>Watch</h2>
        <p>1 Pieces Rs 600/-</p>
      </section>
      <section className="product-name">
        <h2>Car</h2>
        <p>1 Pieces Rs 600/-</p>
      </section>
      <section className="product-name">
        <h2>Moter Bike</h2>
        <p>1 Pieces Rs 600/-</p>
      </section>
      </div>
    </div>
  )
}
function Menu () {
  return (
    <div>
      <h2>hello heding 2</h2>
    </div>
  )
}
function Contect() {
  return (
    <div>
      <h3>how are you</h3>
    </div>
  )
}
export default App;