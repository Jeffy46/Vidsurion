import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./Navbar/Navbar";
import Carousel from "./Carousel/CarouselComponent";
import Suggestions from "./Suggestions/Suggestions";
import Videos from "./Videos/Videos";
import VideoPlayer from "./VideoPlayer/VideoPlayer.js"
import { useState } from "react";
import type { SearchResult } from "./interface/SearchResult";
function App() {
  //Data from navbar search -> videos
  let [results, setResults] = useState<SearchResult[]>([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="container-fluid h-100">
              <Navbar setResults={setResults}></Navbar>
              <Carousel></Carousel>
              <h2 className="text-white">Shows</h2>
              <Suggestions type={"Shows"}></Suggestions>
              <h2 className="text-white">Movies</h2>
              <Suggestions type={"Movies"}></Suggestions>
            </div>
          }
        />
        <Route
          path="/popular"
          element={
            <div className="container-fluid h-100">
              <Navbar setResults={setResults}></Navbar>
              <Videos results={results}></Videos>
            </div>
          }
        />

        <Route
          path="/search"
          element={
            <div className="container-fluid h-100">
              <Navbar setResults={setResults}></Navbar>
              <Videos results={results}></Videos>
            </div>
          }
        />
        <Route
          path="/show/*"
          element={
            <div className="container-fluid h-100">
              <Navbar setResults={setResults}></Navbar>
              <VideoPlayer></VideoPlayer>
            </div>
          }
        />
        <Route
          path="/movie/*"
          element={
            <div className="container-fluid h-100">
              <Navbar setResults={setResults}></Navbar>
              <VideoPlayer></VideoPlayer>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
