import React from 'react'
import Welcome from './components/Welcome'
import User from './components/User'
import Home12 from './components/Home12'
import Aboutus from './components/About.us'
import ContactUs from './components/ContactUs'
import Home1 from './components/Home1'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RegisterFx from './components/RegisterFx'
import Rsubmit from './components/Rsubmit'
import ThemeProvider from './components/ThemeProvider'
import ThemeButton from './components/ThemeButton'
import LoginButton from './components/LoginButton'
import LoginStatus from './components/LoginStatus'





// {/* <Rsubmit/> */}
// {/* <RegisterFx/> */}
//  <div>
//  {/* //     <Navbar/>
// // //     <Footer/> */}
//    <BrowserRouter>

//     <Routes>
//        <Route path="/" element={<Aboutus/>}/>
//       <Route path="/home1" element={<Home1/>}/>
//        <Route path="/contactus" element={<ContactUs/>}/>
//        <Route path='/context' element={
//          <AuthProvider>
//            <LoginButton/>
//             <LoginStatus/>
//          </AuthProvider>

//        }/>
//     </Routes>

//    </BrowserRouter>
//  </div>


import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Apple", price: 200 },
  { id: 2, name: "Banana", price: 60 },
  { id: 3, name: "Orange", price: 50 },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: Number(qty) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container">
      <h1 className="title"> Shopping Cart</h1>

      {/* PRODUCTS */}
      <h2>🛒 Products</h2>
      <div className="products">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2> Cart</h2>
       <p className="empty">Your cart is empty.</p>
      {cart.map((item) => (
        
        <div className="cart-card" key={item.id}>
          
        
          <div>
            
            <strong>
              {item.name} - ₹{item.price} x {item.qty}
            </strong>
            <div>
              Quantity:
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateQty(item.id, e.target.value)}
              />
            </div>
          </div>
          <button className="remove" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h2 className="total">Total: ₹{total}</h2>
    </div>
  );
}



export default App;

