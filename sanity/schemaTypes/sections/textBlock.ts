import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'textBlock',
    title: 'Text Block',
    type: 'object',
    fields: [
        defineField({
            name: 'layout',
            title: 'Bố cục (Layout)',
            type: 'string',
            options: {
                list: [
                    { title: 'Căn giữa - Dàn trải (Giống Ảnh 1)', value: 'centered' },
                    { title: 'Căn trái - Chia cột (Giống Ảnh 2)', value: 'leftAligned' },
                    { title: 'Tối giản (Minimal)', value: 'minimal' },
                ],
                layout: 'radio',
            },
            initialValue: 'centered',
        }),
        defineField({
            name: 'width',
            title: 'Độ rộng tối đa',
            type: 'string',
            options: {
                list: [
                    { title: 'Hẹp (Dễ đọc)', value: 'max-w-3xl' },
                    { title: 'Vừa (Tiêu chuẩn)', value: 'max-w-5xl' },
                    { title: 'Rộng (Toàn màn hình)', value: 'max-w-7xl' },
                ],
            },
            initialValue: 'max-w-5xl',
        }),
        defineField({
            name: 'heading',
            title: 'Tiêu đề (Nếu có)',
            type: 'string',
        }),
        defineField({
            name: 'content',
            title: 'Nội dung văn bản',
            type: 'array',
            of: [{ type: 'block' }],
        }),
        defineField({
            name: 'hasCta',
            title: 'Kèm nút bấm / Link liên kết?',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'ctaText',
            title: 'Chữ trên nút (Link Text)',
            type: 'string',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'ctaUrl',
            title: 'Đường dẫn (URL)',
            type: 'string',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'ctaStyle',
            title: 'Kiểu hiển thị Link',
            type: 'string',
            options: {
                list: [
                    { title: 'Dòng kẻ ngang có mũi tên (Giống IKEA)', value: 'arrowLine' },
                    { title: 'Nút bấm tròn (Button)', value: 'button' },
                    { title: 'Chữ gạch chân (Underline)', value: 'underline' }
                ],
                layout: 'radio'
            },
            initialValue: 'arrowLine',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            blocks: 'content',
            layout: 'layout'
        },
        prepare(selection) {
            const { title, blocks, layout } = selection
            const block = (blocks || []).find((b: any) => b._type === 'block')
            const text = block
                ? block.children.map((c: any) => c.text).join('')
                : 'Chưa có nội dung'

            return {
                title: title || text,
                subtitle: `Kiểu: ${layout === 'centered' ? 'Căn giữa' : 'Căn trái'}`
            }
        }
    }
})