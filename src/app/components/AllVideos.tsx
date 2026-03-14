import { videoData } from "../../../lib/data"
import { VideoCard } from "./videoCard"
export const AllVideos:React.FC = () => {
    return<>
        {
            videoData.map((video:any,idx:number)=>{
                return <VideoCard 
                    key={idx}
                    idx={idx}
                    imagePath={"/images/yt.jpg"}
                    title={video.title}
                    channel={video.channel}
                    views={video.views}
                    date={video.date}  
                />
            })
        }
    </>
}