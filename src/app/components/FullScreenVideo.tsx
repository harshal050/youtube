import Image from "next/image";
import { videoData } from "../../../lib/data";

export const FullScreenVideo:React.FC<{v:number}> = ({v}) =>{
    return <>
        <Image 
            src={videoData[v].imagePath}
            alt=""
            height="1000"
            width="1000"
            className="rounded-xl"
        />
    </>
}
