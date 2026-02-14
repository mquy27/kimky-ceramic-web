import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
    items: { label: string; href: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-secondary">Trang chủ</Link>
            {items.map((item, index) => (
                <div key={item.href} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4" />
                    <Link
                        href={item.href}
                        className={index === items.length - 1 ? "font-semibold text-secondary" : "hover:text-secondary"}
                    >
                        {item.label}
                    </Link>
                </div>
            ))}
        </nav>
    );
}