import { PortableText, PortableTextComponents } from '@portabletext/react'

const myPortableTextComponents: PortableTextComponents = {
    block: {
        h1: ({ children }) => <h1 className="text-4xl md:text-5xl md:my-4 font-bold text-gray-900">{children}</h1>,
        h2: ({ children }) => <h2 className="text-3xl md:text-4xl md:my-4 font-semibold text-gray-800 border-b pb-2">{children}</h2>,
        h3: ({ children }) => <h3 className="text-2xl md:text-3xl md:my-4 font-semibold text-gray-800">{children}</h3>,
        h4: ({ children }) => <h4 className="text-xl md:text-2xl md:my-4 font-medium text-gray-800">{children}</h4>,
        normal: ({ children }) => <p className="leading-7 mb-4 text-gray-700 text-lg">{children}</p>,
        blockquote: ({ children }) => <blockquote className="border-l-4 pl-4 italic my-6 border-indigo-500 bg-gray-50 p-4 rounded-r-lg text-gray-700">{children}</blockquote>,
    },
    list: {
        bullet: ({ children }) => <ul className="list-disc ml-6 mb-4 space-y-2 text-gray-700 text-lg">{children}</ul>,
        number: ({ children }) => <ol className="list-decimal ml-6 mb-4 space-y-2 text-gray-700 text-lg">{children}</ol>,
    },
    marks: {
        strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
        em: ({ children }) => <em className="italic text-gray-800">{children}</em>,
        code: ({ children }) => <code className="bg-gray-100 rounded px-1 py-0.5 font-mono text-sm text-pink-600">{children}</code>,
        link: ({ value, children }) => {
            const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
            return (
                <a href={value?.href} target={target} rel={target === '_blank' ? 'noindex nofollow' : undefined} className="text-indigo-600 hover:text-indigo-800 underline transition-colors">
                    {children}
                </a>
            )
        },
    }
}

interface TextBlockProps {
    content: any[];
}

export default function TextBlock({ content }: TextBlockProps) {
    if (!content) return null;
    return (
        <div className="flex flex-col px-2.5 items-center text-center mt-5 md:mt-16">
            <PortableText value={content} components={myPortableTextComponents} />
        </div>
    )
}
