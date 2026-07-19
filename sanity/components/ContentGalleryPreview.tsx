import React from 'react'
import { urlFor } from '../lib/image'
import { Image as ImageIcon, Type } from 'lucide-react'

export function ContentGalleryPreview(props: any) {
    const { title, reverse, media } = props

    let imageUrl = null
    try {
        if (media && media.asset) {
            imageUrl = urlFor(media).width(100).height(100).url()
        }
    } catch (e) {
        console.error("Error generating image url", e)
    }

    return (
        <div className="flex items-center gap-3 p-1.5">
            {/* Visual Miniature */}
            <div className={`flex gap-1 border border-gray-200 p-1 rounded-md w-[80px] h-[40px] shrink-0 ${reverse ? 'flex-row-reverse' : 'flex-row'} bg-white overflow-hidden items-center`}>
                
                {/* Text Side (Sticky) */}
                <div className={`w-[35%] flex flex-col gap-[3px] justify-center ${reverse ? 'pl-0.5' : 'pr-0.5 border-r border-gray-100'}`}>
                    <div className="h-[3px] w-[90%] rounded-[1px] bg-gray-800"></div>
                    <div className="h-[2px] w-[100%] rounded-[1px] bg-gray-400"></div>
                    <div className="h-[2px] w-[70%] rounded-[1px] bg-gray-400"></div>
                </div>

                {/* Gallery Side */}
                <div className="flex-1 flex gap-[2px] h-[80%] overflow-hidden">
                     <div className="w-[18px] h-full bg-gray-200 rounded-[2px] shrink-0" style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}></div>
                     <div className="flex flex-col gap-[2px] flex-1">
                         <div className="w-full h-[45%] bg-gray-200 rounded-[2px] shrink-0"></div>
                         <div className="w-full flex-1 bg-gray-200 rounded-[2px] shrink-0"></div>
                     </div>
                </div>
            </div>

            {/* Text Info */}
            <div className="flex-1 overflow-hidden">
                <div className="font-semibold text-sm whitespace-nowrap overflow-hidden text-ellipsis text-gray-800">
                    {title || 'Nội dung & Thư viện ảnh'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                    {reverse ? (
                        <><ImageIcon size={12} className="text-gray-400" /> Thư viện (Trái) — <Type size={12} className="text-gray-400" /> Chữ (Phải)</>
                    ) : (
                        <><Type size={12} className="text-gray-400" /> Chữ (Trái) — <ImageIcon size={12} className="text-gray-400" /> Thư viện (Phải)</>
                    )}
                </div>
            </div>
        </div>
    )
}
