import Image from "next/image";

interface QuoteProps {
    text: string;
    author?: string;
    authorRole?: string;
    authorImage?: string;
    blockSpacing?: string;
}

import { getSpacingClass } from "./spacing";

export default function Quote({ text, author, authorRole, authorImage, blockSpacing }: QuoteProps) {
    if (!text) return null;

    return (
        <section className={`w-full ${getSpacingClass(blockSpacing)}`}>
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <blockquote className="max-w-4xl mx-auto flex flex-col gap-6 md:gap-10">
                    <p className="text-lg md:text-xl lg:text-2xl leading-relaxed md:leading-[1.6] font-noto-sans text-left text-gray-900">
                        "{text}"
                    </p>
                    
                    {(author || authorImage) && (
                        <footer className="flex items-center self-end gap-4 md:gap-5">
                            <div className="flex flex-col text-right">
                                {author && (
                                    <span className="text-base md:text-lg font-bold font-noto-sans text-gray-900">
                                        — {author}
                                    </span>
                                )}
                                {authorRole && (
                                    <span className="text-sm md:text-base font-noto-sans mt-0.5 text-gray-500">
                                        {authorRole}
                                    </span>
                                )}
                            </div>
                            
                            {authorImage && (
                                <div className="relative w-30 h-30 md:w-36 md:h-36 rounded-full overflow-hidden shrink-0">
                                    <Image
                                        src={authorImage}
                                        alt={author || 'Author'}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 80px, 96px"
                                    />
                                </div>
                            )}
                        </footer>
                    )}
                </blockquote>
            </div>
        </section>
    )
}
