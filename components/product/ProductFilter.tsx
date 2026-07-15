"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useLocale } from "next-intl"
import { ChevronDown, Search, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { Filter } from "lucide-react"
import MobileFilterDrawer from "./MobileFilterDrawer"

interface ProductFilterProps {
    categories: {
        title: string;
        slug: string;
    }[];
    collections: {
        title: string;
        slug: string;
    }[];
    activeCategorySlug?: string | null;
    activeCollectionSlug?: string | null;
}

export default function ProductFilter({ categories, collections, activeCategorySlug, activeCollectionSlug }: ProductFilterProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const router = useRouter();
    const searchParams = useSearchParams();

    const [openDropdown, setOpenDropdown] = useState<'category' | 'collection' | null>(null);

    const categoryRef = useRef<HTMLDivElement>(null);
    const collectionRef = useRef<HTMLDivElement>(null);

    const currentCategorySlug = activeCategorySlug || searchParams.get("category");
    const currentCategoryName = categories.find(c => c.slug === currentCategorySlug)?.title || (isVi ? "Tất cả sản phẩm" : "All products");

    const currentCollectionSlug = activeCollectionSlug || searchParams.get("collection");
    const currentCollectionName = collections?.find(c => c.slug === currentCollectionSlug)?.title || (isVi ? "Tất cả bộ sưu tập" : "All collections");

    //search state
    const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

    //mobile filter state
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (searchTerm !== searchParams.get("search")) {
                updateParams("search", searchTerm || null);
            }
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const target = event.target as Node;
            if (openDropdown === 'category' && categoryRef.current && !categoryRef.current.contains(target)) {
                setOpenDropdown(null);
            }
            if (openDropdown === 'collection' && collectionRef.current && !collectionRef.current.contains(target)) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openDropdown]);

    const updateParams = (key: 'category' | 'collection' | 'search', value: string | null) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/${locale}/product?${params.toString()}`, { scroll: false });
        setOpenDropdown(null);
    };

    return (
        <header aria-labelledby="product-listing-title" className="font-noto-sans flex items-center justify-between py-4 mb-6 border-b border-gray-100">

            <h1 id="product-listing-title" className="text-md md:text-xl font-bold underline underline-offset-4 decoration-2">
                {isVi ? "Sản phẩm" : "Products"}
            </h1>

            <nav aria-label={isVi ? "Bộ lọc và tìm kiếm" : "Filters and Search"} className="hidden md:flex md:gap-6">
                <div className="relative" ref={categoryRef}>
                    <button
                        onClick={() => setOpenDropdown(openDropdown === 'category' ? null : 'category')}
                        aria-expanded={openDropdown === 'category'}
                        aria-haspopup="listbox"
                        className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border rounded-full text-xs md:text-base transition-colors ${openDropdown === 'category' || currentCategorySlug ? 'border-secondary bg-secondary/5' : 'border-gray-300 hover:border-gray-400'}`}
                    >
                        <span>{currentCategorySlug ? currentCategoryName : (isVi ? "Danh mục" : "Category")}</span>
                        {currentCategorySlug ? (
                            <X className="w-4 h-4 hover:text-red-500" aria-label={isVi ? "Xóa lọc danh mục" : "Clear category filter"} onClick={(e) => {
                                e.stopPropagation();
                                updateParams('category', null);
                            }} />
                        ) : (
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'category' ? 'rotate-180' : ''}`} aria-hidden="true" />
                        )}
                    </button>

                    {openDropdown === 'category' && (
                        <ul role="listbox" aria-label={isVi ? "Chọn danh mục" : "Select category"} className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-200 p-0 m-0 list-none">
                            <li role="option" aria-selected={!currentCategorySlug}>
                                <button
                                    onClick={() => updateParams('category', null)}
                                    className={`w-full text-left px-4 py-2 text-xs md:text-base hover:bg-gray-50 flex items-center justify-between ${!currentCategorySlug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                                >
                                    {isVi ? "Tất cả" : "All"}
                                    {!currentCategorySlug && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                                </button>
                            </li>
                            {categories.map((cat) => (
                                <li key={cat.slug} role="option" aria-selected={currentCategorySlug === cat.slug}>
                                    <button
                                        onClick={() => updateParams('category', cat.slug)}
                                        className={`w-full text-left px-4 py-2 text-xs md:text-base hover:bg-gray-50 flex items-center justify-between cursor-pointer ${currentCategorySlug === cat.slug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                                    >
                                        {cat.title}
                                        {currentCategorySlug === cat.slug && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="relative" ref={collectionRef}>
                    <button
                        onClick={() => setOpenDropdown(openDropdown === 'collection' ? null : 'collection')}
                        aria-expanded={openDropdown === 'collection'}
                        aria-haspopup="listbox"
                        className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border rounded-full text-xs md:text-base transition-colors ${openDropdown === 'collection' || currentCollectionSlug ? 'border-secondary bg-secondary/5' : 'border-gray-300 hover:border-gray-400'}`}
                    >
                        <span>{currentCollectionSlug ? currentCollectionName : (isVi ? "Bộ sưu tập" : "Collection")}</span>
                        {currentCollectionSlug ? (
                            <X className="w-4 h-4 hover:text-red-500" aria-label={isVi ? "Xóa lọc bộ sưu tập" : "Clear collection filter"} onClick={(e) => {
                                e.stopPropagation();
                                updateParams('collection', null);
                            }} />
                        ) : (
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'collection' ? 'rotate-180' : ''}`} aria-hidden="true" />
                        )}
                    </button>
                    {openDropdown === 'collection' && (
                        <ul role="listbox" aria-label={isVi ? "Chọn bộ sưu tập" : "Select collection"} className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-200 p-0 m-0 list-none">
                            <li role="option" aria-selected={!currentCollectionSlug}>
                                <button
                                    onClick={() => updateParams('collection', null)}
                                    className={`w-full text-left px-4 py-2 text-xs md:text-base hover:bg-gray-50 flex items-center justify-between ${!currentCollectionSlug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                                >
                                    {isVi ? "Tất cả" : "All"}
                                    {!currentCollectionSlug && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                                </button>
                            </li>
                            {(collections || []).map((col) => (
                                <li key={col.slug} role="option" aria-selected={currentCollectionSlug === col.slug}>
                                    <button
                                        onClick={() => updateParams('collection', col.slug)}
                                        className={`w-full text-left px-4 py-2 text-xs md:text-base hover:bg-gray-50 flex items-center justify-between cursor-pointer ${currentCollectionSlug === col.slug ? 'font-semibold text-secondary' : 'text-gray-600'}`}
                                    >
                                        {col.title}
                                        {currentCollectionSlug === col.slug && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center justify-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 border border-gray-300 rounded-full">
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <input
                        type="search"
                        placeholder={isVi ? "Tìm kiếm sản phẩm..." : "Search products..."}
                        aria-label={isVi ? "Tìm kiếm sản phẩm" : "Search products"}
                        className="text-xs md:text-base outline-none bg-transparent"
                        value={searchTerm || ""}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>
            </nav>
            <div className="md:hidden">
                <button onClick={() => setIsMobileFilterOpen(true)}
                    aria-label={isVi ? "Mở bộ lọc trên thiết bị di động" : "Open filters on mobile"}
                    aria-expanded={isMobileFilterOpen}
                    className="flex items-center justify-center gap-2 rounded-full font-medium">
                    <Filter className="w-4 h-4" aria-hidden="true" />
                    <span>{isVi ? "Bộ lọc" : "Filters"}</span>
                </button>
            </div>
            <MobileFilterDrawer
                isOpen={isMobileFilterOpen}
                onClose={() => setIsMobileFilterOpen(false)}
                categories={categories}
                collections={collections}
            />
        </header>
    );
}