import { Navigate, useNavigate } from 'react-router-dom';
import '../assets/not_found.jpg'
import type { SearchResult } from '../interface/SearchResult';

import './Suggestions'
interface prop{
    media: SearchResult
}
let Image = ({media}: prop) =>{
    let navigate = useNavigate();

    let handleClick = async () =>{
        //     link = "https://vidsrc.sbs/embed/tv/" + media.id + "/1/1"
        //     link = "https://vidsrc.sbs/embed/movie/" + media.id
        navigate(`/${media.type}/${media.id}`)
    }
    return(
        <img className="h-20 w-125 object-fit-cover highlight" src={media.poster_path ? `https://image.tmdb.org/t/p/original${media.poster_path}`: `src/assets/not_found.jpg`} onClick={handleClick}></img>
    );
}
export default Image;