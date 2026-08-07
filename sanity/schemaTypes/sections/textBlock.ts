import { defineType, defineField } from 'sanity'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'
import { BlockContentIcon } from '@sanity/icons'
import { TextBlockPreview } from '../../components/TextBlockPreview'

export default defineType({
    name: 'textBlock',
    title: 'Text Block',
    type: 'object',
    fields: [
        defineField({
            name: 'hasPadding',
            title: 'Khoảng cách trên dưới (Padding)',
            type: 'boolean',
            initialValue: true,
            description: 'Tắt để văn bản dính sát vào block trên/dưới'
        }),
        defineField({
            name: 'enableAnimation',
            title: 'Hiệu ứng chữ',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'layout',
            title: 'Bố cục (Layout)',
            type: 'string',
            options: {
                list: [
                    { title: 'Căn giữa - Dàn trải', value: 'centered' },
                    { title: 'Căn trái - Chia cột', value: 'leftAligned' },
                    { title: 'Tối giản (Minimal)', value: 'minimal' },
                ],
            },
            components: {
                input: VisualSelector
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
            components: {
                input: VisualSelector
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
                    { title: 'Dòng kẻ ngang có mũi tên', value: 'arrowLine' },
                    { title: 'Nút bấm tròn', value: 'button' },
                    { title: 'Chữ gạch chân', value: 'underline' }
                ],
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'arrowLine',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'layoutPreview',
            title: 'Mô phỏng Giao diện',
            type: 'string',
            components: {
                input: LiveLayoutPreview
            }
        }),
    ],
    components: {
        preview: TextBlockPreview
    },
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
                layout: layout
            }
        }
    }
})