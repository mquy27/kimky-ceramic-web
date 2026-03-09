import { Link } from "@/i18n/routing";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
    items: { label: string; href: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="text-xs md:text-sm text-gray-500 mb-6 leading-relaxed">
            <Link href="/" className="hover:text-secondary transition-colors">Trang chủ</Link>
            {items.map((item, index) => (
                <span key={item.href}>
                    <ChevronRight className="w-4 h-4 mx-1 md:mx-2 inline-block align-middle" />
                    <Link
                        href={item.href}
                        className={`${index === items.length - 1 ? "font-semibold text-secondary" : "hover:text-secondary"} transition-colors`}
                    >
                        {item.label}
                    </Link>
                </span>
            ))}
        </nav>
    );
}