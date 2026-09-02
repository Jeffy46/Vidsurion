import { useNavigate } from "react-router-dom";
import type { SearchResult } from "../../interface/SearchResult";
import "./Video.css"
interface prop{
    media: SearchResult
}
let Video = ({media}: prop) =>{
    let navigate = useNavigate();

    let handleClick = async () =>{
        //     link = "https://vidsrc.sbs/embed/tv/" + media.id + "/1/1"
        //     link = "https://vidsrc.sbs/embed/movie/" + media.id
        navigate(`/${media.type}/${media.id}`)
    }
    return(
        <div className="card w-10 border-0 highlight">
                <img src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.poster_path}`: `src/assets/not_found.jpg`} alt="poster not found" className = "Image" onClick={handleClick}></img>
        </div>
    )
}
export default Video;