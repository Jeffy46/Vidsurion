import { useEffect, useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from './Image';
import type { SearchResult } from '../interface/SearchResult';
import './CarouselComponent.css'
let CarouselComponent = () => {
  const [index, setIndex] = useState(0);
  const [carouselItems, setCarouselItems] = useState([]);
  const handleSelect = (selectedIndex: number) => {
    setIndex(selectedIndex);
  };
  useEffect(()=>{
    let getCarouselItems  = async (): Promise<void> =>{
      const response = await fetch("http://localhost:8080/carousel")
      if (response.ok){
        setCarouselItems(await response.json());
      }else{
        console.log("Error in fetching!")
      }
    }
    getCarouselItems();
  },[]);
  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>
      {carouselItems.map((media: SearchResult, index: number) => (
        <Carousel.Item key={index}>
          <ExampleCarouselImage media={media} />
          <Carousel.Caption>
            <h3>{media.title}</h3>
            
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarouselComponent;