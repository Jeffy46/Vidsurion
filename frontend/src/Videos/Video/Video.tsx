import type { SearchResult } from "../../interface/SearchResult";
import "./Video.css"
interface prop{
    media: SearchResult
}
let Video = ({media}: prop) =>{
    return(
        <div className="card w-10 border-0">
                <img src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.poster_path}`: `src/assets/not_found.jpg`} alt="poster not found" className = "Image"></img>
        </div>
    )
}
export default Video;