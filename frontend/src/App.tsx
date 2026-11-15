import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { HomePage, MoviePage, ResultPage, ShowPage } from "./pages/pages";
import Navbar from "./components/Navbar";

let App = () => {
  return (
    <>
      <BrowserRouter>
        <div className="w-full min-h-screen flex flex-col">
          {" "}
          <Navbar />
          <main className="w-full flex flex-col flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/popular"
                element={<ResultPage requestType="popular" />}
              />
              <Route
                path="/shows"
                element={<ResultPage requestType="show" />}
              />
              <Route
                path="/movies"
                element={<ResultPage requestType="movie" />}
              />
              <Route
                path="/query/:query"
                element={<ResultPage requestType="query" />}
              />
              <Route path="/overview/show/:id" element={<ShowPage />} />
              <Route path="/overview/movie/:id" element={<MoviePage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
