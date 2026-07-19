"use client";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import kimkylogo from '@/public/kimky_logo_white.svg';
import footerBg from '@/public/ceramic-pettern.png';
import Image from "next/image";
import { useState } from "react";
import { Facebook, Instagram, ChevronDown } from 'lucide-react';

export default function Footer({ data }: { data?: any }) {
    const locale = useLocale();
    const isVi = locale === 'vi';

    const [isWhyChooseOpen, setIsWhyChooseOpen] = useState(false);
    const [isSupportOpen, setIsSupportOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    return (
        <footer className="bg-gray-200 mt-10 md:mt-16 py-16 relative overflow-hidden [text-shadow:0_2px_4px_rgb(0_0_0/1)]">
            <div className="absolute inset-x-0 top-0 z-10 min-h-[1000px] w-full pointer-events-none">
                <Image 
                    src={data?.backgroundImage || footerBg} 
                    alt="Footer Background" 
                    fill 
                    className="object-cover object-top" 
                    priority 
                />
            </div>
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="grid grid-cols-1 min-[769px]:grid-cols-12 gap-8 relative z-20">
                <div className="min-[769px]:col-span-5">
                    <div className="flex flex-col gap-5" itemScope itemType="https://schema.org/Organization">
                        <div className="flex flex-col gap-2.5">
                            <Link href="/" className="flex items-center justify-center min-[769px]:justify-start gap-2.5">
                                <Image src={data?.logo || kimkylogo} alt="Kim Kỳ Ceramic Logo" width={120} height={120} itemProp="logo" className="rounded-full w-[120px] h-[120px] md:w-[120px] md:h-[120px]" />
                                <span className="text-4xl font-bold font-lora text-white" itemProp="name">Kimky Ceramic</span>
                            </Link>
                            <p className="text-white text-2xl text-center min-[769px]:text-start font-semibold" itemProp="description">
                                {data?.slogan || (isVi ? "Nghệ thuật - Ứng dụng - Phong cách" : "Art - Application - Style")}
                            </p>
                        </div>
                        <address className="space-y-1 not-italic">
                            <h3 className="text-base text-white mb-2">{isVi ? "Liên hệ" : "Contact"}</h3>
                            <div className="flex flex-col gap-1">
                                <p className="text-base font-bold text-white">
                                    {isVi ? "Số điện thoại:" : "Phone:"}
                                    {data?.phones && data.phones.length > 0 ? (
                                        data.phones.map((phone: string, index: number) => (
                                            <span key={index}>
                                                <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-base text-gray-100 hover:underline" itemProp="telephone"> {phone}</a>
                                                {index < data.phones.length - 1 && ' - '}
                                            </span>
                                        ))
                                    ) : (
                                        <>
                                            <a href="tel:0901579990" className="text-base text-gray-100 hover:underline" itemProp="telephone"> 0901 579 990</a> -
                                            <a href="tel:0936908590" className="text-base text-gray-100 hover:underline" itemProp="telephone"> 0936 908 590</a> -
                                            <a href="tel:0789377666" className="text-base text-gray-100 hover:underline" itemProp="telephone"> 0789 377 666</a>
                                        </>
                                    )}
                                </p>
                                <p className="text-base text-white font-bold">
                                    Email: <a href={`mailto:${data?.email || 'kimkyceramic@gmail.com'}`} className="text-base text-gray-100 hover:underline" itemProp="email">{data?.email || 'kimkyceramic@gmail.com'}</a>
                                </p>
                                <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                                    <p className="text-base text-white font-bold">
                                        {isVi ? "Địa chỉ văn phòng:" : "Office Address:"}
                                        <a href={data?.officeLink || "https://maps.app.goo.gl/7MYY9QgD7LxQeFDL9"} target="_blank" rel="noopener noreferrer" className="text-base text-gray-100 hover:underline" itemProp="streetAddress">
                                            {data?.officeAddress || (isVi ? 'Tầng trệt AEON MALL TÂN PHÚ, Số 30 đường Tân Thắng, phường Sơn Kỳ, quận Tân Phú, TP. Hồ Chí Minh' : 'Ground Floor AEON MALL TAN PHU, No. 30 Tan Thang Street, Son Ky Ward, Tan Phu District, Ho Chi Minh City')}
                                        </a>
                                    </p>
                                </div>
                                <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                                    <p className="text-base text-white font-bold">
                                        {isVi ? "Địa chỉ xưởng sản xuất:" : "Factory Address:"}
                                        <a href={data?.factoryLink || "https://maps.app.goo.gl/QeBfYS8XRb6VngoK8"} target="_blank" rel="noopener noreferrer" className="text-base text-gray-100 hover:underline" itemProp="streetAddress">
                                            {data?.factoryAddress || (isVi ? '123 Đường ABC, Quận 1, Thành phố Hồ Chí Minh' : '123 ABC Street, District 1, Ho Chi Minh City')}
                                        </a>
                                    </p>
                                </div>
                                <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                                    <p className="text-base text-white font-bold">
                                        {isVi ? "Địa chỉ workshop:" : "Workshop Address:"}
                                        <a href={data?.workshopLink || "https://maps.app.goo.gl/7MYY9QgD7LxQeFDL9"} target="_blank" rel="noopener noreferrer" className="text-base text-gray-100 hover:underline" itemProp="streetAddress">
                                            {data?.workshopAddress || (isVi ? 'Tầng trệt AEON MALL TÂN PHÚ, Số 30 đường Tân Thắng, phường Sơn Kỳ, quận Tân Phú, TP. Hồ Chí Minh' : 'Ground Floor AEON MALL TAN PHU, No. 30 Tan Thang Street, Son Ky Ward, Tan Phu District, Ho Chi Minh City')}
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </address>
                    </div>
                </div>

                <div className="min-[769px]:col-span-2">
                    <nav aria-label="Footer Navigation">
                        <button onClick={() => setIsAboutOpen(!isAboutOpen)}
                            className="flex w-full justify-between min-[769px]:cursor-default group">
                            <h3 className="text-white font-bold text-lg md:mb-6">{isVi ? "Khám phá" : "Explore"}</h3>
                            <ChevronDown className={`w-5 h-5 text-white min-[769px]:hidden transition-transform duration-200 ${isAboutOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <ul className={`space-y-4 ${isAboutOpen ? 'block' : 'hidden'} min-[769px]:block`}>
                            <li>
                                <Link href="/" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Trang chủ" : "Home"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Câu chuyện" : "Stories"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog/custom" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Độc bản" : "Custom"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog/workshop" className="text-white text-base hover:underline transition-colors">
                                    Workshop
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className="min-[769px]:col-span-2">
                    <nav aria-label="Footer Navigation">
                        <button onClick={() => setIsSupportOpen(!isSupportOpen)}
                            className="flex w-full justify-between min-[769px]:cursor-default group">
                            <h3 className="text-white font-bold text-lg md:mb-6">{isVi ? "Hỗ trợ" : "Support"}</h3>
                            <ChevronDown className={`w-5 h-5 text-white min-[769px]:hidden transition-transform duration-200 ${isSupportOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <ul className={`space-y-4 ${isSupportOpen ? 'block' : 'hidden'} min-[769px]:block`}>
                            <li>
                                <Link href="/" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Chính sách công ty" : "Company Policy"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Chính sách bảo mật" : "Privacy Policy"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Câu hỏi thường gặp" : "FAQs"}
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="min-[769px]:col-span-3">
                    <nav aria-label="Footer Navigation">
                        <button
                            className="flex w-full items-center justify-between min-[769px]:cursor-default group"
                            onClick={() => setIsWhyChooseOpen(!isWhyChooseOpen)}
                        >
                            <h3 className="text-white font-bold text-lg md:mb-6">{isVi ? "Vì sao chọn chúng tôi?" : "Why choose us?"}</h3>
                            <ChevronDown className={`w-5 h-5 text-white min-[769px]:hidden transition-transform duration-200 ${isWhyChooseOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <ul className={`space-y-4 ${isWhyChooseOpen ? 'block' : 'hidden'} min-[769px]:block`}>
                            <li>
                                <Link href="/blog" className="text-white text-base hover:underline transition-colors">
                                    {isVi ? "Câu chuyện" : "Stories"}
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white relative z-20">
                <div className="flex flex-col gap-4 min-[769px]:flex-row justify-between items-center">
                    <p className="text-white text-sm min-[769px]:text-base">{data?.copyright || `© ${new Date().getFullYear()} Kim Kỳ Ceramic. All rights reserved.`}</p>
                    <div className="flex flex-col min-[769px]:flex-row gap-4 items-center">
                        <p className="text-base text-white font-semibold min-[769px]:border-r border-white min-[769px]:pr-4">{isVi ? "Theo dõi chúng tôi" : "Follow us"}</p>
                        <div className="flex gap-4 items-center">
                            {(data?.facebook || !data) && (
                                <Link href={data?.facebook || "https://www.facebook.com/workshopgomkimky"} className="text-white hover:underline transition-colors transform hover:scale-110" aria-label="Facebook">
                                    <Facebook className="w-5 h-5" />
                                </Link>
                            )}
                            {(data?.instagram || !data) && (
                                <Link href={data?.instagram || "https://www.instagram.com/workshopgomkimky"} className="text-white hover:underline transition-colors transform hover:scale-110" aria-label="Instagram">
                                    <Instagram className="w-5 h-5" />
                                </Link>
                            )}
                            {(data?.tiktok || !data) && (
                                <Link href={data?.tiktok || "/"} className="text-white hover:underline transition-colors transform hover:scale-110" aria-label="Tiktok">
                                    <TiktokIcon className="w-5 h-5" />
                                </Link>
                            )}
                            {(data?.zalo || !data) && (
                                <Link href={data?.zalo || "https://zalo.me/0789377666"} className="text-white hover:underline transition-colors transform hover:scale-110" aria-label="Zalo">
                                    <ZaloIcon className="w-8 h-8" />
                                </Link>
                            )}
                            {(data?.whatsapp || !data) && (
                                <Link href={data?.whatsapp || "/"} className="text-white hover:underline transition-colors transform hover:scale-110" aria-label="Whatsapp">
                                    <WhatsappIcon className="w-5 h-5" />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </footer>
    );
}

const TiktokIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const WhatsappIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
);

const ZaloIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <rect x="0" y="0" width="24" height="24" rx="4" fill="currentColor" fillOpacity="0" />
        <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" fontSize="10" fontWeight="900"
            fill="currentColor" style={{ fontFamily: 'Arial, sans-serif' }}>
            Zalo
        </text>
    </svg>
);