import React from 'react'

export function QuotePreview(props: any) {
    const { title, subtitle } = props // Sanity maps 'text' -> 'title', 'author' -> 'subtitle' via select

    return (

        <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded flex flex-col gap-1">
            <div className="text-base italic font-serif text-gray-600 leading-snug">
                "{title || 'Nội dung trích dẫn...'}"
            </div>
            <div className="text-xs text-gray-400 font-semibold text-right mt-1">
                — {subtitle || 'Tác giả'}
            </div>
        </div>
    )
}
