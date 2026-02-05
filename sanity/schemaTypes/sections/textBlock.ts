import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'textBlock',
    title: 'Text Block',
    type: 'object',
    fields: [
        defineField({
            name: 'content',
            title: 'Nội dung',
            type: 'array',
            of: [{ type: 'block' }],
        }),
    ],
    preview: {
        select: {
            blocks: 'content'
        },
        prepare(selection) {
            const { blocks } = selection
            // Tìm block đầu tiên là text để hiển thị
            const block = (blocks || []).find((block: any) => block._type === 'block')
            const text = block
                ? block.children
                    .filter((child: any) => child._type === 'span')
                    .map((span: any) => span.text)
                    .join('')
                : 'Chưa có nội dung'

            return {
                title: text,
                subtitle: 'Đoạn văn bản (Text Block)'
            }
        }
    }
})