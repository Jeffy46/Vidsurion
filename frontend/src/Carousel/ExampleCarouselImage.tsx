import '../assets/not_found.jpg'
import type { SearchResult } from '../interface/SearchResult';
import './CarouselComponent.css'
interface prop{
    media: SearchResult
}
let ExampleCarouselImage = ({media}: prop) =>{
    return(
        <div className="overflow-hidden container-fluid container-height no-padding">
            <img className="w-100 h-32 object-fit-cover zoom-image img-fluid" src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.backdrop_path}`: `src/assets/not_found.jpg`}></img>
        </div>
    );
}
export default ExampleCarouselImage;