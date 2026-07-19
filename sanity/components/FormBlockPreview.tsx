import React from 'react'
import { FileText } from 'lucide-react'

export function FormBlockPreview(props: any) {
    const { title, formType, layout } = props

    const formTypeName = 
        formType === 'workshop' ? 'Đăng ký Workshop' : 
        formType === 'custom_order' ? 'Đặt làm gốm' : 
        formType === 'newsletter' ? 'Nhận bản tin' : 'Liên hệ';

    return (
        <div className="flex items-center gap-3 p-1.5">
            {/* Visual Miniature */}
            <div className="flex flex-col gap-1 border border-gray-200 p-1 rounded-md w-[80px] h-[40px] shrink-0 bg-white justify-center items-center">
                {layout === 'split' ? (
                    <div className="flex w-full h-full gap-[3px] items-center p-[2px]">
                        <div className="w-[45%] h-full bg-gray-200 rounded-[1px]"></div>
                        <div className="flex flex-col w-[55%] h-full gap-[2.5px] justify-center">
                            <div className="w-[80%] h-[2px] bg-gray-600 rounded-[1px]"></div>
                            <div className="w-full h-[2px] bg-gray-300 rounded-[1px]"></div>
                            <div className="w-full h-[2px] bg-gray-300 rounded-[1px]"></div>
                            <div className="w-[60%] h-[3px] bg-blue-500 rounded-[1px] mt-[1px]"></div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col w-[60%] h-full gap-[2.5px] justify-center items-center">
                        <div className="w-[80%] h-[2px] bg-gray-600 rounded-[1px]"></div>
                        <div className="w-full h-[2px] bg-gray-300 rounded-[1px]"></div>
                        <div className="w-full h-[2px] bg-gray-300 rounded-[1px]"></div>
                        <div className="w-[70%] h-[3px] bg-blue-500 rounded-[1px] mt-[1px]"></div>
                    </div>
                )}
            </div>

            {/* Text Info */}
            <div className="flex-1 overflow-hidden">
                <div className="font-semibold text-sm whitespace-nowrap overflow-hidden text-ellipsis text-gray-800 flex items-center gap-1.5">
                    {title || 'Form Đăng ký / Liên hệ'}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                    <FileText size={12} className="text-gray-400" />
                    <span>Dạng: {formTypeName} • {layout === 'split' ? '2 Cột' : 'Căn giữa'}</span>
                </div>
            </div>
        </div>
    )
}
