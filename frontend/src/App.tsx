import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import Navbar from './Navbar/Navbar';
import Carousel from './Carousel/Carousel';
import Videos from './Videos/Videos';
function App() {
  return(
    <div className = "container-fluid">
      <Navbar></Navbar>
      <Carousel></Carousel>
      <Videos></Videos>
    </div>
  );
}

export default App
