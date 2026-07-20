"use client";

import { Link } from '@/i18n/routing';
import Image from 'next/image';
import kimkyLogo from '@/public/kimky_logo.svg';
import kimkyLogoWhite from '@/public/kimky_logo_white.svg';
import { Menu, X, Phone, ArrowRight, Mail, MessageCircle, ChevronDown, ChevronUp, ArrowDown, Facebook, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from 'react';
import LanguageSwitcher from './LanguageSwitcher';

import { useTranslations } from 'next-intl';

export default function Navbar({ navData }: { navData?: any }) {
    const t = useTranslations('Navbar');
    const [open, setOpen] = useState(false);
    const [expandedItem, setExpandedItem] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isTransparentConfigured, setIsTransparentConfigured] = useState(false);
    const menuOpenRef = useRef(open);

    useEffect(() => {
        menuOpenRef.current = open;
    }, [open]);

    useEffect(() => {
        const handleSetTransparent = (e: any) => setIsTransparentConfigured(e.detail);
        window.addEventListener('set-nav-transparent', handleSetTransparent);
        return () => window.removeEventListener('set-nav-transparent', handleSetTransparent);
    }, []);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            setIsScrolled(currentScrollY > 50);

            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                if (!menuOpenRef.current) setIsVisible(false);
            } else if (currentScrollY < lastScrollY) {
                setIsVisible(true);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { label: t('blog'), href: "/blog" },
        {
            label: t('collections'),
            href: "/product",
            children: [
                {
                    label: t('category'),
                    href: "/product",
                    subItems: navData?.categories?.map((c: any) => ({ label: c.title, href: `/product/${c.slug}`, imageUrl: c.imageUrl })) || []
                },
                {
                    label: t('featuredCollection'),
                    href: "/product",
                    subItems: navData?.collections?.map((c: any) => ({ label: c.title, href: `/collection/${c.slug}`, imageUrl: c.imageUrl })) || []
                }
            ]
        },
        { label: t('custom'), href: "/blog/custom" },
        { label: t('workshop'), href: "/blog/workshop" },
        {
            label: t('contact'),
            href: "/blog/contact",
            children: [
                { label: "Facebook", href: "https://www.facebook.com/workshopgomkimky", icon: <Facebook className="w-5 h-5 text-blue-500" /> },
                { label: "Whatsapp", href: "tel:0789377666", icon: <MessageSquare className="w-4 h-4 text-green-500" /> },
                { label: "Zalo", href: "https://zalo.me/0789377666", icon: <MessageCircle className="w-4 h-4 text-blue-500" /> },
                { label: "Hotline", href: "tel:0789377666", icon: <Phone className="w-4 h-4 text-green-500" /> }
            ]
        },
    ];

    const isTransparent = isTransparentConfigured && !isScrolled && !open;

    return (
        <>
            <header className={`${isTransparent ? 'bg-transparent text-white' : 'bg-primary text-secondary'} sticky top-0 z-50 transition-all duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="max-w-7xl mx-auto py-3 px-4 min-[769px]:px-0 flex items-center justify-between flex-wrap w-full">
                    <div className="flex items-center justify-between w-full min-[769px]:w-auto">
                        <Link href="/" className="flex items-center gap-2">
                            <Image priority src={isTransparent ? kimkyLogoWhite : kimkyLogo} alt="Logo kim kỳ ceramic" width={75} height={75} className="w-[75px] h-[75px] md:w-[80px] md:h-[80px]" />
                            <div className='flex flex-col items-center'>
                                <p className={`${isTransparent ? 'text-white' : 'text-button'} font-lora text-2xl font-bold transition-colors`}>Kim Kỳ</p>
                                <p className={`${isTransparent ? 'text-gray-200' : 'text-secondary'} font-noto-sans text-base font-medium transition-colors`}>Ceramic</p>
                            </div>
                        </Link>
                        <button
                            className={`${isTransparent ? 'text-white' : 'text-secondary'} min-[769px]:hidden p-2 transition-colors`}
                            onClick={() => setOpen(!open)}
                            aria-label={t('toggleNavMenu')}
                        >
                            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>
                    </div>

                    {/* Desktop Menu */}
                    <nav aria-label="Desktop Navigation" className={`hidden min-[769px]:flex items-center ${isTransparent ? 'text-white' : 'text-secondary'} font-noto-sans text-base justify-around w-full min-[769px]:gap-8 min-[769px]:w-auto transition-colors`}>
                        <ul className="flex gap-4">
                            {menuItems.map((link) => (
                                <li key={link.label} className="relative group">
                                    <Link
                                        href={link.href}
                                        data-text={link.label}
                                        className={`menu-link min-[769px]:hover:font-bold px-4 py-2 border-none transition-all inline-block ${isTransparent ? 'text-white hover:opacity-80' : 'bg-button text-white rounded-full'}`}
                                    >
                                        {link.label}
                                    </Link>

                                    {link.children && (
                                        <ul className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-[60]">
                                            {link.children.map((child: any, index: number) => (
                                                <li key={child.label} className={`${index !== 0 ? "border-t border-gray-100" : ""} relative group/sub`}>
                                                    <Link
                                                        href={child.href}
                                                        className="flex items-center gap-3 px-4 py-3 text-secondary hover:bg-gray-50 transition-colors rounded-xl font-medium text-sm w-full"
                                                    >
                                                        {child.icon && (
                                                            <span className="text-button shrink-0">
                                                                {child.icon}
                                                            </span>
                                                        )}
                                                        <span className="flex-1">{child.label}</span>
                                                        {child.subItems && <ChevronDown className="w-4 h-4 -rotate-90 shrink-0" />}
                                                    </Link>

                                                    {child.subItems && child.subItems.length > 0 && (
                                                        <ul className="absolute left-full top-0 w-64 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 transform origin-top-left overflow-hidden z-70 ml-1">
                                                            {child.subItems.map((sub: any, subIndex: number) => (
                                                                <li key={sub.label} className={subIndex !== 0 ? "border-t border-gray-100" : ""}>
                                                                    <Link
                                                                        href={sub.href}
                                                                        className="flex items-center gap-3 px-4 py-3 text-secondary hover:bg-gray-50 transition-colors font-medium text-sm"
                                                                    >
                                                                        {sub.imageUrl && (
                                                                            <div className="relative w-8 h-8 rounded overflow-hidden shrink-0">
                                                                                <Image
                                                                                    src={sub.imageUrl}
                                                                                    alt={sub.label}
                                                                                    fill
                                                                                    sizes="32px"
                                                                                    className="object-cover"
                                                                                />
                                                                            </div>
                                                                        )}
                                                                        {sub.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className='hidden min-[769px]:flex items-center justify-center w-full min-[769px]:w-auto gap-2'>
                        <p className={`${isTransparent ? 'text-white' : 'text-secondary'} font-lora text-lg font-medium transition-colors`}>{t('madeIn')}</p>
                        <LanguageSwitcher isTransparent={isTransparent} />
                    </div>
                </div>
            </header>

            {/* Tablet Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 min-[769px]:hidden ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setOpen(false)}
                aria-hidden="true"
            />

            {/* Mobile Menu Drawer */}
            <div className={`
                fixed top-0 right-0 h-full w-full sm:w-[450px] bg-primary z-[70] flex flex-col min-[769px]:hidden
                transform transition-transform duration-300 ease-in-out
                ${open ? 'translate-x-0' : 'translate-x-full'}
            `}
                role="dialog"
                aria-modal="true"
                aria-label={t('mobileNav')}
            >
                <div className="flex justify-end py-6 px-2">
                    <LanguageSwitcher />
                    <button
                        onClick={() => setOpen(false)}
                        className="text-secondary p-2 hover:bg-black/5 rounded-full transition-colors"
                        aria-label={t('closeMenu')}
                    >
                        <X className="w-6 h-6" aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Mobile Navigation" className="flex flex-col items-center mt-4 w-full">
                    <ul className="w-full">
                        {menuItems.map((link) => (
                            <li key={link.label} className="w-full">
                                {link.children ? (
                                    <div className="w-full flex flex-col border-b mb-6">
                                        <div className="text-2xl flex items-center justify-between text-secondary font-noto-sans font-bold w-full px-4 py-2">
                                            <Link
                                                href={link.href}
                                                className="flex-1 text-left hover:text-black/70 transition-colors"
                                                onClick={() => setOpen(false)}
                                            >
                                                {link.label}
                                            </Link>
                                            <button
                                                className="p-2 -mr-2 cursor-pointer hover:bg-black/5 rounded-full transition-colors"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setExpandedItem(expandedItem === link.label ? null : link.label);
                                                }}
                                                aria-label={t('expand')}
                                            >
                                                {expandedItem === link.label ? (
                                                    <ArrowDown className="w-6 h-6" aria-hidden="true" />
                                                ) : (
                                                    <ArrowRight className="w-6 h-6" aria-hidden="true" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`
                                            flex flex-col overflow-y-auto transition-all duration-300 ease-in-out
                                            ${expandedItem === link.label ? 'max-h-[50vh] opacity-100 mb-4' : 'max-h-0 opacity-0'}
                                        `}>
                                            {link.children.map((child: any) => (
                                                <div key={child.label} className="w-full flex flex-col">
                                                    <Link
                                                        href={child.href}
                                                        className="flex items-center gap-3 px-6 py-3 text-secondary hover:bg-black/5 transition-colors font-semibold text-lg"
                                                        onClick={() => { if (!child.subItems) setOpen(false); }}
                                                    >
                                                        {child.icon && (
                                                            <span className="text-button shrink-0">
                                                                {child.icon}
                                                            </span>
                                                        )}
                                                        {child.label}
                                                    </Link>
                                                    {child.subItems && child.subItems.length > 0 && (
                                                        <div className="flex flex-col pl-4 border-l-2 border-black/10 ml-6 mr-4 mb-2">
                                                            {child.subItems.map((sub: any) => (
                                                                <Link
                                                                    key={sub.label}
                                                                    href={sub.href}
                                                                    className="flex items-center gap-3 px-4 py-2 text-secondary hover:bg-black/5 transition-colors font-normal text-base"
                                                                    onClick={() => setOpen(false)}
                                                                >
                                                                    {sub.imageUrl ? (
                                                                        <div className="relative w-6 h-6 rounded-md overflow-hidden shrink-0 shadow-sm border border-gray-100">
                                                                            <Image
                                                                                src={sub.imageUrl}
                                                                                alt={sub.label}
                                                                                fill
                                                                                sizes="24px"
                                                                                className="object-cover"
                                                                            />
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-black/30 w-6 flex justify-center">-</span>
                                                                    )}
                                                                    <span>{sub.label}</span>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="text-2xl flex items-center justify-between text-secondary font-noto-sans font-bold transition-colors w-full px-4 py-2 border-b mb-6"
                                        onClick={() => setOpen(false)}
                                    >
                                        {link.label}
                                        <ArrowRight className="w-6 h-6" aria-hidden="true" />
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>
    );
}