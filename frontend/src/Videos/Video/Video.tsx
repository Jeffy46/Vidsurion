import type { SearchResult } from "../../interface/SearchResult";
import "./Video.css"
interface prop{
    media: SearchResult
}
let Video = ({media}: prop) =>{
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
        <div className="card w-10 border-0 highlight">
                <img src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.poster_path}`: `src/assets/not_found.jpg`} alt="poster not found" className = "Image" onClick={handleClick}></img>
        </div>
    )
}
export default Video;