import { useEffect, useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from './ExampleCarouselImage';
import type { SearchResult } from '../interface/SearchResult';
function CarouselComponent() {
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
    console.log(carouselItems)

  },[]);
  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>
      {carouselItems.map((media: SearchResult, index: number) => (
        <Carousel.Item key={index}>
          <ExampleCarouselImage media={media} />
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarouselComponent;