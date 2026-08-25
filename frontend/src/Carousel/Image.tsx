import '../assets/not_found.jpg'
import type { SearchResult } from '../interface/SearchResult';
import './CarouselComponent.css'

interface prop{
    media: SearchResult
}
let Image = ({media}: prop) =>{
    let handleClick = async () =>{
        let link = "";
        if(media.type === "show"){
            link = "https://vidsrc.sbs/embed/tv/" + media.id + "/1/1"
        }else{
            link = "https://vidsrc.sbs/embed/movie/" + media.id
        }
        window.open(link, '_blank'); // Opens in new tab
    }
    return(
        <div className="overflow-hidden d-flex container-height no-padding">
            <img className="w-100 h-40 object-fit-cover zoom-image img-fluid" src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.backdrop_path}`: `src/assets/not_found.jpg`} onClick={handleClick}></img>
        </div>
    );
}
export default Image;