import '../assets/not_found.jpg'
import type { SearchResult } from '../interface/SearchResult';
import './Suggestions'
interface prop{
    media: SearchResult
}
let Image = ({media}: prop) =>{
    return(
        <img className="h-20 w-125 object-fit-cover highlight" src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.poster_path}`: `src/assets/not_found.jpg`}></img>
    );
}
export default Image;