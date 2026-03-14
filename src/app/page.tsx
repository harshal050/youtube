// import { videoCard } from "@/components/videoCard";
// import Image from "next/image";
// import { FunctionComponent } from "react";
// import * as React from 'react'

import { VideoCard } from "./components/videoCard";
import {videoData} from "../../lib/data"

export default function Home() {
  return (
    <div className="grid grid-cols-4">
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
    </div>
  );
}

