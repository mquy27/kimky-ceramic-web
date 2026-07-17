import React from 'react'

export function TextBlockPreview(props: any) {
    const { title, layout } = props

    return (
        <div className="flex items-center gap-3 p-1.5">
            {/* Visual Miniature */}
            <div className="flex flex-col gap-1 border border-gray-200 p-1.5 rounded-md w-[80px] h-[40px] shrink-0 bg-white justify-center items-center">
                {layout === 'leftAligned' ? (
                    <div className="flex w-full gap-[3px] items-start">
                         <div className="w-[30%] h-[3px] bg-gray-700 rounded-[1px] mt-0.5"></div>
                         <div className="flex-1 flex flex-col gap-[2px]">
                              <div className="w-full h-[2px] bg-gray-400 rounded-[1px]"></div>
                              <div className="w-[90%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                              <div className="w-[80%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                         </div>
                    </div>
                ) : layout === 'minimal' ? (
                     <div className="flex flex-col w-full gap-[2.5px] items-start px-1">
                          <div className="w-[50%] h-[3px] bg-gray-700 rounded-[1px]"></div>
                          <div className="flex flex-col gap-[2px] w-full">
                              <div className="w-[95%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                              <div className="w-[80%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                          </div>
                     </div>
                ) : (
                    // Centered
                    <div className="flex flex-col w-full gap-[2.5px] items-center text-center">
                          <div className="w-[60%] h-[3px] bg-gray-700 rounded-[1px]"></div>
                          <div className="flex flex-col gap-[2px] w-full items-center">
                              <div className="w-[90%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                              <div className="w-[75%] h-[2px] bg-gray-400 rounded-[1px]"></div>
                          </div>
                     </div>
                )}
            </div>

            {/* Text Info */}
            <div className="flex-1 overflow-hidden">
                <div className="font-semibold text-sm whitespace-nowrap overflow-hidden text-ellipsis text-gray-800">
                    {title || 'Khối Văn bản (Text)'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                    Kiểu: {layout === 'centered' ? 'Căn giữa (Dàn trải)' : layout === 'leftAligned' ? 'Căn trái (Chia cột)' : 'Tối giản (Minimal)'}
                </div>
            </div>
        </div>
    )
}
