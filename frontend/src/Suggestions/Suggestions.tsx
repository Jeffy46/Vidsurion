import { useEffect, useState } from "react";
import { Carousel } from "react-bootstrap";
import type { SearchResult } from "../interface/SearchResult";
import Image from "./Image";
import React from "react";
import './Suggestions.css'
interface prop{
    type: string;
}
let Suggestions = ({type}: prop) => {
  let [results, setResults] = useState([]);
  let cluster: SearchResult[][] = [];
  let temp: SearchResult[] = [];
  let count = 0;
  useEffect(() => {
    let getPopularX = async (): Promise<void> => {
      const response = await fetch("http://localhost:8080/popular" + type);
      if (response.ok) {
        setResults(await response.json());
      } else {
        console.log("Error in fetching!");
      }
    };
    getPopularX();
  }, []);
  let per = 8;
  for (let i = 0; i < results.length; i++) {
    count += 1;
    let show: SearchResult = results[i];
    temp.push(show);
    if (count % per == 0) {
      cluster.push(temp);
      temp = [];
      count = 0;
    }
  }
  console.log(cluster);
  const [index, setIndex] = useState(0);
  const handleSelect = (selectedIndex: number) => {
    setIndex(selectedIndex);
  };
  return (
    <Carousel activeIndex={index} onSelect={handleSelect} indicators={false} interval={null} controls={true}>
      {cluster.map((list: SearchResult[], listIndex: number) => (
        <Carousel.Item key={listIndex}>
          {list.map((media: SearchResult, mediaIndex: number) => (
            <React.Fragment key={mediaIndex}>
              <Image media={media} />
            </React.Fragment>
          ))}
        </Carousel.Item>
      ))}
    </Carousel>
  );
};
export default Suggestions;
