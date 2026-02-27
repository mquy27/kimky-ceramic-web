interface QuoteProps {
    text: string;
    author?: string;
}

export default function Quote({ text, author }: QuoteProps) {
    if (!text) return null;
    return (
        <blockquote className="max-w-3xl mx-auto px-2.5 py-4 text-left md:text-center mt-5 md:mt-16 italic text-2xl lg:text-3xl font-medium text-gray-800">
            "{text}"
            {author && <footer className="text-sm text-gray-500 mt-3 font-medium not-italic tracking-wide">— {author}</footer>}
        </blockquote>
    )
}
