"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDown, Filter, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface ProductFilterProps {
    categories: {
        title: string;
        slug: string;
    }[];
}

export default function ProductFilter({ categories }: ProductFilterProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentCategorySlug = searchParams.get("category");
    const currentCategoryName = categories.find(c => c.slug === currentCategorySlug)?.title || "Tất cả sản phẩm";

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSelectCategory = (slug: string) => {
        if (currentCategorySlug === slug) {
            router.push("/product", { scroll: false });
        } else {
            router.push(`/product?category=${slug}`, { scroll: false });
        }
        setIsOpen(false);
    };

    return (
        <div className="flex items-center justify-between py-4 mb-6 border-b border-gray-100">
            <div className="flex items-center gap-3 md:gap-6">
                <h1 className="text-lg md:text-xl font-bold underline underline-offset-4 decoration-2">
                    {currentCategorySlug ? currentCategoryName : "Tất cả sản phẩm"}
                </h1>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border rounded-full text-sm md:text-base transition-colors ${isOpen || currentCategorySlug ? 'border-secondary bg-secondary/5' : 'border-gray-300 hover:border-gray-400'}`}
                    >
                        <span>{currentCategorySlug ? currentCategoryName : "Loại gốm"}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                            <button
                                onClick={() => handleSelectCategory("")}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${!currentCategorySlug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                            >
                                Tất cả
                                {!currentCategorySlug && <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.slug}
                                    onClick={() => handleSelectCategory(cat.slug)}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${currentCategorySlug === cat.slug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                                >
                                    {cat.title}
                                    {currentCategorySlug === cat.slug && <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border border-gray-300 rounded-full text-sm md:text-base hover:border-gray-400 transition-colors">
                    <span>Bộ sưu tập</span>
                    <ChevronDown className="w-4 h-4" />
                </button>
            </div>

            {/* Filter Icon (Placeholder) */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Filter className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
            </button>
        </div>
    );
}