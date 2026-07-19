import React from 'react'
import { urlFor } from '../lib/image'
import { Image as ImageIcon } from 'lucide-react'

export function MosaicGalleryPreview(props: any) {
    const { images, layout } = props
    const isLeftBig = layout === 'left-big' // Default

    // Helper to get URL
    const getUrl = (img: any) => {
        try {
            if (img?._type === 'videoItem' && img?.videoFile?.asset) return urlFor(img.videoFile).width(150).height(150).url()
            if (img && img.asset) return urlFor(img).width(150).height(150).url()
        } catch (e) { }
        return null
    }

    const imgUrls = (images || []).map(getUrl)

    return (
        <div className="flex gap-3 items-center p-1.5">
            <div
                className="w-[80px] h-[50px] bg-gray-50 border border-gray-200 rounded grid gap-0.5 p-0.5 shrink-0"
                style={{ gridTemplateColumns: isLeftBig ? '1.5fr 1fr' : '1fr 1.5fr' }}
            >
                <div
                    className={`bg-gray-300 bg-cover bg-center rounded-sm ${isLeftBig ? 'order-1' : 'order-2'}`}
                    style={imgUrls[0] ? { backgroundImage: `url(${imgUrls[0]})` } : {}}
                />

                <div className={`grid grid-rows-2 gap-0.5 ${isLeftBig ? 'order-2' : 'order-1'}`}>
                    <div
                        className="bg-gray-300 bg-cover bg-center rounded-sm"
                        style={imgUrls[1] ? { backgroundImage: `url(${imgUrls[1]})` } : {}}
                    />
                    <div
                        className="bg-gray-300 bg-cover bg-center rounded-sm"
                        style={imgUrls[2] ? { backgroundImage: `url(${imgUrls[2]})` } : {}}
                    />
                </div>
            </div>

            <div>
                <div className="font-semibold text-sm text-gray-800">Bộ sưu tập Mosaic</div>
                <div className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                    <ImageIcon size={12} className="text-gray-400" />
                    <span>
                        {isLeftBig ? 'Ảnh lớn bên Trái' : 'Ảnh lớn bên Phải'}
                        {images?.length > 0 && ` • ${images.length} ảnh`}
                    </span>
                </div>
            </div>
        </div>
    )
}
