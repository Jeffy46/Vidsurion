import "./VideoPlayer.css";
import { useLocation, useParams } from "react-router-dom";
let VideoPlayer = () => {
  const location = useLocation();
  const [, type, id] = location.pathname.split("/");    
  return (
        <div className="container-fluid w-100 temp ">
      <div className="row">
        <div className="col-2 border border-dark no-padding">
          <div className="d-flex flex-column ">
            <div className="text-center border border-dark ">Episode List</div>
            <div>Episode Buttons</div>
          </div>
        </div>
        <div className="col-10 border border-dark no-padding">
            <div className="ratio ratio-16x9">
                <iframe
                    className="w-100 h-100 no-padding"
                    src={
                    type === "show"
                        ? `https://vidsrc.sbs/embed/tv/${id}/1/1`
                        : `https://vidsrc.sbs/embed/movie/${id}`
                    }
                    title={type === "show" ? "TV Show Player" : "Movie Player"}
                    allowFullScreen
                    style={{ border: "none" }}
                />
            </div>
          
        </div>
      </div>
    </div>
  );
};
export default VideoPlayer;
//     link = "https://vidsrc.sbs/embed/tv/" + media.id + "/1/1"
//     link = "https://vidsrc.sbs/embed/movie/" + media.id
