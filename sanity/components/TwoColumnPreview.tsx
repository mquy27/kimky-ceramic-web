import React from 'react'
import { urlFor } from '../lib/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function TwoColumnPreview(props: any) {
    // Props are passed directly from the 'select' query
    const { title, reverse, media, backgroundColor } = props

    // Handle image URL generation safely
    let imageUrl = null
    try {
        if (media && media.asset) {
            imageUrl = urlFor(media).width(100).height(100).url()
        }
    } catch (e) {
        console.error("Error generating image url", e)
    }

    const bgColor = backgroundColor?.hex || '#f9fafb';
    const txtColor = props.textColor?.hex || '#1f2937';

    return (
        <div className="flex items-center gap-3 p-1.5">
            {/* Visual Miniature */}
            <div className={`flex gap-1 border border-gray-200 p-1 rounded-md w-[80px] h-[40px] shrink-0 items-center ${reverse ? 'flex-row-reverse' : 'flex-row'}`} style={{ backgroundColor: bgColor }}>
                {/* Image Box */}
                <div
                    className="w-8 h-8 bg-gray-300 bg-cover bg-center rounded-sm shrink-0 flex items-center justify-center text-gray-400 text-[10px]"
                    style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : {}}
                >
                    {!imageUrl && 'IMG'}
                </div>

                {/* Text Lines */}
                <div className="flex-1 flex flex-col gap-0.5 justify-center h-full">
                    <div className="h-1 w-full rounded-[1px]" style={{ backgroundColor: txtColor }}></div>
                    <div className="h-[3px] w-[70%] rounded-[1px]" style={{ backgroundColor: txtColor, opacity: 0.7 }}></div>
                    <div className="h-[3px] w-[90%] rounded-[1px]" style={{ backgroundColor: txtColor, opacity: 0.7 }}></div>
                </div>
            </div>

            {/* Text Info */}
            <div className="flex-1 overflow-hidden">
                <div className="font-semibold text-sm whitespace-nowrap overflow-hidden text-ellipsis text-gray-800">
                    {title || 'Khối 2 cột (Chưa có tiêu đề)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                    {reverse ? (
                        <><ArrowLeft size={12} className="text-gray-400" /> Ảnh Trái — Chữ Phải</>
                    ) : (
                        <><ArrowRight size={12} className="text-gray-400" /> Ảnh Phải — Chữ Trái</>
                    )}
                </div>
            </div>
        </div>
    )
}
