import "./Navbar.css";
import React, { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from 'react-router-dom';

import type {SearchResult} from "../interface/SearchResult"
interface prop{
  setResults: Dispatch<SetStateAction<SearchResult[]>>
}
let Navbar = ({setResults}: prop) => {
  const navigate = useNavigate();
  let getSearchData  = async (query: string): Promise<void> =>{
    const response = await fetch("http://localhost:8080/" + query)
    if (response.ok){
      setResults(await response.json());
    }else{
      console.log("Error in fetching!")
    }
  }
  let getPopularData  = async (): Promise<void> =>{
    const response = await fetch("http://localhost:8080/popular")
    if (response.ok){
      setResults(await response.json());
    }else{
      console.log("Error in fetching!")
    }
    console.log("test")
  }
  let handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void =>{
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    getSearchData(formData.get("input") as string)
    console.log(getSearchData(formData.get("input") as string));
    navigate('/search'); 
  }
  let handlePopular = (e: React.MouseEvent<HTMLElement>): void =>{
    e.preventDefault();
    navigate('/popular'); 
    getPopularData();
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
                <a className="nav-link text-white" href="/">
                    Home
                </a>
            </li>
          <li className="nav-item" onClick={handlePopular}>
            <a className="nav-link text-white" href="/popular">
              Popular
            </a>
          </li>
        </ul>
        
        <form className="form-inline my-2 my-lg-0 search-bar w-75 " method="post" onSubmit={handleSubmit}>
          <input
            className="form-control mr-sm-2 no-rad-right"
            type="search"
            placeholder="Search"
            aria-label="Search"
            name="input"
            required
          ></input>
          <button
            className="btn btn-outline-success my-2 my-sm-0 text-white no-rad-left glow-btn"
            type="submit"
          >
            Search
          </button>
        </form>
        <button className="btn btn-outline-success my-2 my-sm-0 text-white glow-btn">Login</button>
      </div>
    </nav>
  );
};
export default Navbar;
