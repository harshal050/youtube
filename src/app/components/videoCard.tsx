import Image from "next/image"
import Link from "next/link"
import React from "react"

interface VideoCardProps{
    idx:number
    imagePath:string,
    title:string
    channel:string
    views:string
    date:string
}

export const VideoCard:React.FC<VideoCardProps> =({idx,imagePath,title, channel, views, date})=> {
    return (
        <>
        {/* <h1 className="text-white">{key}</h1> */}
        <Link key={idx} href={`/watch/?v=${idx+""}`}>
            <div className="cursor-pointer">
                <div>
                    <Image 
                        src={imagePath}
                        alt=""
                        height="300"
                        width="350"
                        className="rounded-xl"
                    />
                </div>
                <div className="flex flex-row">
                    <Avatar path={"/images/logo.jpg"} />
                    <div className=" max-w-full m-2">
                        <div className="text-white text-sm font-medium">{title}</div>
                        <div className="font-thin text-xs text-taupe-400">{channel}</div>
                        <div className="flex flex-row gap-2 font-thin text-xs text-taupe-400">
                            <div>{views} views</div>
                            <div >{date} day ago</div>
                        </div>
                    </div>
                </div>
            </div>
            </Link>
        </>
    )
}


const Avatar:React.FC<{path:string}> = ({path}) =>{
    return (
        <div>
            <Image
                src={path}
                alt=""
                height="40"
                width="40"
                className="rounded-full m-2"
            />
        </div>
    )
}
