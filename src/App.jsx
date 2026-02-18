import React from "react"
import { useState } from 'react'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddUnit from "./components/AddUnit";
import bookings from "./components/bookings";
import UnitDetails from "./components/UnitDetails";
import {Toaster} from "react-hot-toast";
import { BrowserRouter, Router,Routes,Route } from "react-router-dom";
import './App.css'

function App() {

 /* return (
   <div>
    <Navbar/>
    <Home/>
    <addUnit/>
    <bookings/>
   </div> 
  */
 function App() {
  return (
    <Router>
      <Toaster position="top-center" /> {/* Global notification container */}
      <Navbar />
      <div className="container">
        <Link to="/">Home</Link>
        <Link to="./components/AddUnit">AddUnit</Link>
        <Link to="./components/bookings">bookings</Link>
        <Link to="./components/Navbar">Navbar</Link>
        <Link to="./components/UnitDetails">UnitDetails</Link>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="./components/AddUnit" element={<AddUnit />} />
          <Route path="./components/bookings" element={<MyBookings />} />
          <Route path="./components/UnitDetails" element={<UnitDetails />} />
           <Route path="./components/Navbar" element={<Navbar />} />
        </Routes>
      </div>
    </Router>
  );
}

}

export default App
