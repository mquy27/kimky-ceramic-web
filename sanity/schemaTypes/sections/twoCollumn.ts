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