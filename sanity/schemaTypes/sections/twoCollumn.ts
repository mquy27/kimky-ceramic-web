import { defineField, defineType } from 'sanity'
import { TwoColumnPreview } from '../../components/TwoColumnPreview'

export default defineType({
    name: 'twoColumn',
    title: 'Khối 2 Cột (Zig-Zag)',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Tiêu đề (H2)',
            type: 'string',
        }),
        defineField({
            name: 'content',
            title: 'Nội dung',
            type: 'array',
            of: [{ type: 'block' }]
        }),
        defineField({
            name: 'hasCta',
            title: 'Kèm nút bấm / Link liên kết?',
            type: 'boolean',
            initialValue: false,
            options: {
                // @ts-expect-error - Custom options for BooleanSelector component
                list: [
                    { title: 'Không có Nút', value: false, icon: 'no-cta' },
                    { title: 'Có Nút bấm', value: true, icon: 'has-cta' }
                ]
            },
            components: {
                input: BooleanSelector
            }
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
                layout: 'radio'
            },
            initialValue: 'arrowLine',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'image',
            title: 'Hình ảnh',
            type: 'image',
            options: { hotspot: true }
        }),
        defineField({
            name: 'reverse',
            title: 'Đảo ngược vị trí? (Ảnh trái - Chữ phải)',
            type: 'boolean',
            initialValue: false,
            description: 'Bật lên thì Ảnh sẽ nằm bên Trái. Tắt đi thì Ảnh nằm bên Phải.'
        })
    ],
    components: {
        preview: TwoColumnPreview
    },
    preview: {
        select: {
            title: 'title',
            media: 'image',
            reverse: 'reverse'
        }
    }
})