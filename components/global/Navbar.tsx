"use client";

import Link from 'next/link';
import Image from 'next/image';
import kimkyLogo from '@/public/kimky-logo.png';
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { useState } from 'react';

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const menuItems = [
        { label: "Câu chuyện", href: "/" },
        { label: "Về chúng tôi", href: "/" },
        { label: "Bộ sưu tập", href: "/" },
        { label: "Workshop", href: "/" },
        { label: "Liên hệ", href: "/" },
    ];

    return (
        <nav className="flex items-center justify-between flex-wrap bg-primary h-20 px-4 md:px-[120px] relative z-50">
            <div className="flex items-center justify-between w-full md:w-auto">
                <Link href="/" className="text-xl font-bold text-white">
                    <Image priority src={kimkyLogo} alt="Logo" width={60} height={60} />
                </Link>
                <button
                    className="md:hidden text-secondary p-2"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X /> : <Menu />}
                </button>
            </div>

            {/* Desktop Menu */}
            <div className='hidden md:flex items-center text-secondary font-nunito text-base justify-around w-full md:gap-8 md:w-auto'>
                {menuItems.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        data-text={link.label}
                        className="menu-link md:hover:font-bold transition-all"
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            <div className='hidden md:flex items-center justify-center w-full md:w-auto'>
                <a href='tel:0909090909' className='flex items-center justify-center gap-1 bg-button text-white px-4 py-2 rounded-full md:cursor-pointer md:hover:scale-105 transition-all'>
                    <Phone className="w-4 h-4" />
                    Liên hệ tôi
                </a>
            </div>

            {/* Tablet Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 md:hidden ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <div className={`
                fixed top-0 right-0 h-full w-full sm:w-[450px] bg-primary z-[70] flex flex-col md:hidden
                transform transition-transform duration-300 ease-in-out
                ${open ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <div className="flex justify-end py-6 px-2">
                    <button
                        onClick={() => setOpen(false)}
                        className="text-secondary p-2 hover:bg-black/5 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-col items-center mt-4 w-full">
                    {menuItems.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-2xl flex items-center justify-between text-secondary font-nunito font-bold transition-colors w-full px-4 py-2 border-b mb-6"
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                            <ArrowRight className="w-6 h-6" />
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}