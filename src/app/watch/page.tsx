"use client"

import { useSearchParams } from 'next/navigation'
import {videoData} from "../../../lib/data"
import { FullScreenVideo } from '../components/FullScreenVideo'
import { AllVideos } from '../components/AllVideos'

export default function Watch() {
    const searchprams = useSearchParams()
    const v =  Number(searchprams.get("v")) || 0
    return(
        <>
            <div className='grid grid-cols-12 w-full'>
                <div className='col-span-9'>
                    <FullScreenVideo v={v}/>
                </div>
                <div className='col-span-3'>
                    <h1>222</h1>
                    <AllVideos />
                </div>
            </div>        
        </>
    )
}