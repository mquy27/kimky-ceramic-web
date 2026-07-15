
"use client"
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";

interface MobileFilterDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    categories: any[];
    collections: any[];
}

export default function MobileFilterDrawer({ isOpen, onClose, categories, collections }: MobileFilterDrawerProps) {
    const locale = useLocale();
    const isVi = locale === 'vi';
    const router = useRouter();
    const searchParams = useSearchParams();

    //Draft State
    const [draftCategory, setDraftCategory] = useState<string | null>(null);
    const [draftCollection, setDraftCollection] = useState<string | null>(null);

    const VISIBLE_ITEMS_COUNT = 8;
    const [shouldShowAllCategories, setShouldShowAllCategories] = useState(false);
    const [shouldShowAllCollections, setShouldShowAllCollections] = useState(false);

    //everytime open the drawer, save url to draft state
    useEffect(() => {
        if (isOpen) {
            setDraftCategory(searchParams.get("category"));
            setDraftCollection(searchParams.get("collection"));
        }
    }, [isOpen, searchParams])

    //apply function
    const applyFilter = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (draftCategory) {
            params.set("category", draftCategory);
        } else {
            params.delete("category");
        }
        if (draftCollection) {
            params.set("collection", draftCollection);
        } else {
            params.delete("collection");
        }
        router.push(`/${locale}/product?${params.toString()}`, { scroll: false });
        onClose();
    }

    //reset filter function
    const handleReset = () => {
        setDraftCategory(null);
        setDraftCollection(null);
    };

    if (!isOpen) return null;

    return (
        // overlay bg
        <div
            className="fixed font-noto-sans inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
        >
            {/* main panel */}
            <article className="w-full md:max-w-md bg-white h-full md:h-auto flex flex-col animate-in slide-in-from-bottom duration-300">
                {/* header */}
                <header className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 id="mobile-filter-title" className="text-lg font-bold">{isVi ? "Bộ lọc sản phẩm" : "Product Filters"}</h2>
                    <button onClick={onClose} aria-label={isVi ? "Đóng bảng lọc" : "Close filter panel"} className="p-2 hover:text-red-500 transition-colors cursor-pointer">
                        <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                </header>
                {/* content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {/* category */}
                    <section aria-labelledby="filter-category-title">
                        <h3 id="filter-category-title" className="font-semibold mb-3 text-secondary">{isVi ? "Danh mục" : "Category"}</h3>
                        <div className="flex flex-wrap gap-2" role="group" aria-label={isVi ? "Chọn danh mục sản phẩm" : "Select product category"}>
                            <button
                                aria-pressed={!draftCategory}
                                onClick={() => setDraftCategory(null)}
                                className={`px-4 py-2 rounded-full text-sm border transition-all cursor-pointer ${!draftCategory ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                    }`}
                            >
                                {isVi ? "Tất cả" : "All"}
                            </button>
                            {(shouldShowAllCategories ? categories : categories.slice(0, VISIBLE_ITEMS_COUNT)).map((cat) => (
                                <button
                                    key={cat.slug}
                                    aria-pressed={draftCategory === cat.slug}
                                    onClick={() => setDraftCategory(draftCategory === cat.slug ? null : cat.slug)}
                                    className={`px-4 py-2 rounded-full text-sm border transition-all cursor-pointer ${draftCategory === cat.slug ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                        }`}
                                >
                                    {cat.title}
                                </button>
                            ))}
                            {categories.length > VISIBLE_ITEMS_COUNT && (
                                <button
                                    onClick={() => setShouldShowAllCategories(!shouldShowAllCategories)}
                                    aria-expanded={shouldShowAllCategories}
                                    className="px-4 py-2 rounded-full text-sm border border-dashed border-gray-300 text-gray-500 hover:text-secondary hover:border-secondary transition-colors cursor-pointer"
                                >
                                    {shouldShowAllCategories ? (isVi ? "Thu gọn" : "Show less") : `${isVi ? "Xem thêm" : "Show more"} (+${categories.length - VISIBLE_ITEMS_COUNT})`}
                                </button>
                            )}
                        </div>
                    </section>
                    {/* collection */}
                    <section aria-labelledby="filter-collection-title">
                        <h3 id="filter-collection-title" className="font-semibold mb-3 text-secondary">{isVi ? "Bộ sưu tập" : "Collection"}</h3>
                        <div className="flex flex-wrap gap-3" role="group" aria-label={isVi ? "Chọn bộ sưu tập" : "Select collection"}>
                            <button aria-pressed={!draftCollection} onClick={() => setDraftCollection(null)}
                                className={`px-4 py-2 rounded-full text-sm border transition-all cursor-pointer ${!draftCollection ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                    }`}>
                                {isVi ? "Tất cả" : "All"}
                            </button>
                            {(shouldShowAllCollections ? collections : collections.slice(0, VISIBLE_ITEMS_COUNT)).map((col) => (
                                <button
                                    key={col.slug}
                                    aria-pressed={draftCollection === col.slug}
                                    onClick={() => setDraftCollection(draftCollection === col.slug ? null : col.slug)}
                                    className={`px-4 py-2 rounded-full text-sm border transition-all cursor-pointer ${draftCollection === col.slug ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                        }`}>
                                    {col.title}
                                </button>
                            ))}
                            {collections.length > VISIBLE_ITEMS_COUNT && (
                                <button
                                    onClick={() => setShouldShowAllCollections(!shouldShowAllCollections)}
                                    aria-expanded={shouldShowAllCollections}
                                    className="px-4 py-2 rounded-full text-sm border border-dashed border-gray-300 text-gray-500 hover:text-secondary hover:border-secondary transition-colors cursor-pointer"
                                >
                                    {shouldShowAllCollections ? (isVi ? "Thu gọn" : "Show less") : `${isVi ? "Xem thêm" : "Show more"} (+${collections.length - VISIBLE_ITEMS_COUNT})`}
                                </button>
                            )}
                        </div>
                    </section>
                </div>
                <footer className="p-4 border-t border-gray-100 flex gap-3 bg-white pb-safe">
                    <button
                        onClick={handleReset}
                        className="flex-1 py-3 px-4 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
                    >
                        {isVi ? "Xóa chọn" : "Reset"}
                    </button>
                    <button
                        onClick={applyFilter}
                        className="flex-1 py-3 px-4 bg-secondary text-white rounded-xl font-bold shadow-lg shadow-secondary/20 hover:bg-secondary/90 cursor-pointer"
                    >
                        {isVi ? "Áp dụng" : "Apply"} ({[draftCategory, draftCollection].filter(Boolean).length})
                    </button>
                </footer>
            </article>
        </div>
    )
}
