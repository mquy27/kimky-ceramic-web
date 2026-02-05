import React from 'react'
import { urlFor } from '../lib/image'

export function HeroImagePreview(props: any) {
    const { title, media, layout } = props

    let imageUrl = null
    try {
        if (media && media.asset) {
            imageUrl = urlFor(media).width(400).height(200).url()
        }
    } catch (e) {
        console.error("Error generating image url", e)
    }

    const isFull = layout === 'full'

    return (
        <div className="p-2 flex flex-col gap-2">
            <div className={`h-[120px] bg-gray-100 border border-gray-200 rounded overflow-hidden relative flex items-center justify-center ${isFull ? '' : 'px-6'}`}>
                <div
                    className={`w-full bg-gray-300 flex items-center justify-center text-gray-400 bg-cover bg-center ${isFull ? 'h-full rounded-none shadow-none' : 'h-[80%] rounded shadow-sm'}`}
                    style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : {}}
                >
                    {!imageUrl && <span className="text-xs">IMAGE</span>}
                </div>

                <div className="absolute top-1 right-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
                    {isFull ? 'Full Width' : 'Boxed'}
                </div>
            </div>

            <div className="text-[13px] font-semibold text-gray-800 text-center">
                {title || 'Chưa có chú thích'}
            </div>
        </div>
    )
}
