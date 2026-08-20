import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Navbar from './Navbar/Navbar';
import Carousel from './Carousel/Carousel';
import Suggestions from './Suggestions/Suggestions';
import Videos from './Videos/Videos';
function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className = "container-fluid">
            <Navbar></Navbar>
            <Carousel></Carousel>
            <Suggestions></Suggestions>
          </div>
        }/>
        <Route path="/popular" element={
          <div className = "container-fluid">
            <Navbar></Navbar>
            <Videos></Videos>
          </div>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App
