import "./Videos.css"
import Video from "./Video/Video"
import type { SearchResult } from "../interface/SearchResult"
interface prop{
    results: SearchResult[]
}
let Videos = ({results}:prop) =>{
    return(
        <div className="container-fluid temp d-flex flex-row flex-wrap flex-shrink-0 gap-2 justify-content-center">
                {results.map((media: SearchResult) => (
                    <Video media={media}></Video>
                ))}
        </div>
    )
}   
export default Videos