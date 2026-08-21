import "./Navbar.css";
import React, { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from 'react-router-dom';

import type {SearchResult} from "../interface/SearchResult"
interface prop{
  setResults: Dispatch<SetStateAction<SearchResult[]>>
}
let Navbar = ({setResults}: prop) => {
  const navigate = useNavigate();
  let getData  = async (query: string): Promise<void> =>{
    const response = await fetch("http://localhost:8080/" + query)
    if (response.ok){
      setResults(await response.json());
    }else{
      console.log("Error in fetching!")
    }
  }

  let handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void =>{
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    getData(formData.get("input") as string)
    console.log(    getData(formData.get("input") as string));
    navigate('/search'); 
  }

  return (
    <nav className=" navbar navbar-expand-lg navbar-light Navbar">
      
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse d-flex justify-content-between" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
            <li className="nav-item">
                <a className="nav-link" href="/">
                    Home
                </a>
            </li>
          <li className="nav-item">
            <a className="nav-link" href="/popular">
              Popular
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              id="navbarDropdown"
              role="button"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Genres
            </a>
            <div className="dropdown-menu" aria-labelledby="navbarDropdown">
              <a className="dropdown-item" href="#">
                Action
              </a>
              <a className="dropdown-item" href="#">
                Another action
              </a>
              <div className="dropdown-divider"></div>
              <a className="dropdown-item" href="#">
                Something else here
              </a>
            </div>
          </li>
        </ul>
        <form className="form-inline my-2 my-lg-0 search-bar w-75" method="post" onSubmit={handleSubmit}>
          <input
            className="form-control mr-sm-2"
            type="search"
            placeholder="Search"
            aria-label="Search"
            name="input"
          ></input>
          <button
            className="btn btn-outline-success my-2 my-sm-0"
            type="submit"
          >
            Search
          </button>
        </form>
        <button className="btn btn-outline-success my-2 my-sm-0">Login</button>
      </div>
    </nav>
  );
};
export default Navbar;
