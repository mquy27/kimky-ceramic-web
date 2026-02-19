"use client"
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
interface MobileFilterDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    categories: any[];
    collections: any[];
}

export default function MobileFilterDrawer({ isOpen, onClose, categories, collections }: MobileFilterDrawerProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    //Draft Staete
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

    //appy function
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
        router.push(`/product?${params.toString()}`, { scroll: false });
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
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 animate-in fade-in duration-200">
            {/* main panel */}
            <div className="w-full md:max-w-md bg-white h-full md:h-auto flex flex-col
            animate-in slide-in-from-bottom duration-300">
                {/* header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold">Bộ lọc sản phẩm</h2>
                    <button onClick={onClose} className="p-2 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>
                {/* content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {/* category */}
                    <div>
                        <h3 className="font-semibold mb-3 text-secondary">Danh mục</h3>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setDraftCategory(null)}
                                className={`px-4 py-2 rounded-full text-sm border transition-all ${!draftCategory ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                    }`}
                            >
                                Tất cả
                            </button>
                            {(shouldShowAllCategories ? categories : categories.slice(0, VISIBLE_ITEMS_COUNT)).map((cat) => (
                                <button
                                    key={cat.slug}
                                    onClick={() => setDraftCategory(draftCategory === cat.slug ? null : cat.slug)}
                                    className={`px-4 py-2 rounded-full text-sm border transition-all ${draftCategory === cat.slug ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                        }`}
                                >
                                    {cat.title}
                                </button>
                            ))}
                            {categories.length > VISIBLE_ITEMS_COUNT && (
                                <button
                                    onClick={() => setShouldShowAllCategories(!shouldShowAllCategories)}
                                    className="px-4 py-2 rounded-full text-sm border border-dashed border-gray-300 text-gray-500 hover:text-secondary hover:border-secondary transition-colors"
                                >
                                    {shouldShowAllCategories ? "Thu gọn" : `Xem thêm (+${categories.length - VISIBLE_ITEMS_COUNT})`}
                                </button>
                            )}
                        </div>
                    </div>
                    {/* collection */}
                    <div>
                        <h3 className="font-semibold mb-3 text-secondary">Bộ sưu tập</h3>
                        <div className="flex flex-wrap gap-3">
                            <button onClick={() => setDraftCollection(null)}
                                className={`px-4 py-2 rounded-full text-sm border transition-all ${!draftCollection ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                    }`}>
                                Tất cả
                            </button>
                            {(shouldShowAllCollections ? collections : collections.slice(0, VISIBLE_ITEMS_COUNT)).map((col) => (
                                <button
                                    key={col.slug}
                                    onClick={() => setDraftCollection(draftCollection === col.slug ? null : col.slug)}
                                    className={`px-4 py-2 rounded-full text-sm border transition-all ${draftCollection === col.slug ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-600'
                                        }`}>
                                    {col.title}
                                </button>
                            ))}
                            {collections.length > VISIBLE_ITEMS_COUNT && (
                                <button
                                    onClick={() => setShouldShowAllCollections(!shouldShowAllCollections)}
                                    className="px-4 py-2 rounded-full text-sm border border-dashed border-gray-300 text-gray-500 hover:text-secondary hover:border-secondary transition-colors"
                                >
                                    {shouldShowAllCollections ? "Thu gọn" : `Xem thêm (+${collections.length - VISIBLE_ITEMS_COUNT})`}
                                </button>
                            )}
                        </div>
                    </div>

                </div>
                <div className="p-4 border-t border-gray-100 flex gap-3 bg-white pb-safe">
                    <button
                        onClick={handleReset}
                        className="flex-1 py-3 px-4 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50"
                    >
                        Xóa chọn
                    </button>
                    <button
                        onClick={applyFilter}
                        className="flex-1 py-3 px-4 bg-secondary text-white rounded-xl font-bold shadow-lg shadow-secondary/20 hover:bg-secondary/90"
                    >
                        Áp dụng ({[draftCategory, draftCollection].filter(Boolean).length})
                    </button>
                </div>
            </div>
        </div>
    )
}
