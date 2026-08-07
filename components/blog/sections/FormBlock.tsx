'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FormBlockProps {
    title?: string;
    description?: string;
    formType?: 'contact' | 'workshop' | 'custom_order' | 'newsletter';
    submitButtonText?: string;
    successMessage?: string;
    emailRecipient?: string;
    layout?: 'centered' | 'split';
    image?: string;
    imageSize?: 'standard' | 'tall' | 'square';
    backgroundColor?: any;
    blockSpacing?: string;
}

import { getSpacingClass } from "./spacing";

export default function FormBlock({
    title = 'Đăng ký ngay',
    description,
    formType = 'contact',
    submitButtonText = 'Gửi thông tin',
    successMessage = 'Cảm ơn bạn! Chúng tôi đã nhận được thông tin.',
    layout = 'centered',
    image,
    imageSize = 'standard',
    backgroundColor,
    blockSpacing
}: FormBlockProps) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const bgColor = backgroundColor?.hex;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Giả lập call API thành công
        setIsSubmitted(true);
    };

    const renderFields = () => {
        switch (formType) {
            case 'newsletter':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email của bạn *</label>
                            <input type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="example@email.com" />
                        </div>
                    </>
                );
            case 'workshop':
                return (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên *</label>
                                <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Tên của bạn" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                                <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="090 123 4567" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Chọn Workshop *</label>
                            <select required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white">
                                <option value="">-- Chọn Khóa học / Workshop --</option>
                                <option value="basic">Workshop Làm gốm cơ bản (1 buổi)</option>
                                <option value="advance">Khóa học Vuốt gốm Bàn xoay (4 buổi)</option>
                                <option value="kids">Workshop Sáng tạo cho bé</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng người tham gia *</label>
                                <input type="number" min="1" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="1" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Ngày mong muốn</label>
                                <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
                            </div>
                        </div>
                    </>
                );
            case 'custom_order':
            case 'contact':
            default:
                return (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên *</label>
                                <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Tên của bạn" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                                <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="090 123 4567" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="example@email.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                {formType === 'custom_order' ? 'Mô tả ý tưởng/Yêu cầu của bạn *' : 'Lời nhắn *'}
                            </label>
                            <textarea required rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition resize-none" placeholder="Nhập nội dung..."></textarea>
                        </div>
                    </>
                );
        }
    };

    const FormContent = (
        <div className="w-full">
            {isSubmitted ? (
                <div className="text-center py-10 animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Gửi thành công!</h3>
                    <p className="text-gray-600">{successMessage}</p>
                    <button 
                        onClick={() => setIsSubmitted(false)}
                        className="mt-6 text-black font-medium hover:underline"
                    >
                        Gửi thêm thông tin khác
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 animate-in fade-in duration-500">
                    <div className="mb-2">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{title}</h2>
                        {description && <p className="text-gray-600">{description}</p>}
                    </div>
                    
                    {renderFields()}
                    
                    <button 
                        type="submit" 
                        className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors mt-2 shadow-sm"
                    >
                        {submitButtonText}
                    </button>
                </form>
            )}
        </div>
    );

    return (
        <section className={bgColor ? getSpacingClass(blockSpacing, true) : getSpacingClass(blockSpacing)} style={bgColor ? { backgroundColor: bgColor } : {}}>
            <div className="container mx-auto px-4 max-w-7xl">
                {layout === 'split' ? (
                    <div className="flex flex-col md:flex-row gap-10 items-center">
                        <div className="w-full md:w-1/2">
                            {image ? (
                                <div className={`relative w-full rounded-2xl overflow-hidden bg-gray-100 ${
                                    imageSize === 'tall' ? 'aspect-[3/4] md:h-[800px] lg:h-[900px]' :
                                    imageSize === 'square' ? 'aspect-square h-fit' :
                                    'aspect-[4/3] md:aspect-[5/4] h-fit md:h-[680px]'
                                }`}>
                                    <Image src={image} alt={title} fill className="object-cover" />
                                </div>
                            ) : (
                                <div className={`w-full rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 ${
                                    imageSize === 'tall' ? 'aspect-[3/4] md:h-[800px] lg:h-[900px]' :
                                    imageSize === 'square' ? 'aspect-square h-fit' :
                                    'aspect-[4/3] md:aspect-[5/4] h-fit md:h-[680px]'
                                }`}>
                                    Chưa có hình ảnh
                                </div>
                            )}
                        </div>
                        <div className="w-full md:w-1/2">
                            {FormContent}
                        </div>
                    </div>
                ) : (
                    <div className="w-full max-w-3xl mx-auto">
                        {FormContent}
                    </div>
                )}
            </div>
        </section>
    );
}
