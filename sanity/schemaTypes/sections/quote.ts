import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { QuotePreview } from '../../components/QuotePreview'
import { BlockquoteIcon } from '@sanity/icons'

export default defineType({
    name: 'quote',
    title: 'Trích dẫn (Quote)',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'text',
            title: 'Nội dung trích dẫn',
            type: 'text',
            rows: 3
        }),
        defineField({
            name: 'author',
            title: 'Tên tác giả',
            type: 'string'
        }),
        defineField({
            name: 'authorRole',
            title: 'Chức danh / Vai trò',
            type: 'string',
            description: 'Ví dụ: Nhà thiết kế, Sáng lập viên...'
        }),
        defineField({
            name: 'authorImage',
            title: 'Ảnh tác giả',
            type: 'image',
            options: { hotspot: true }
        })
    ],
    components: {
        preview: QuotePreview
    },
    preview: {
        select: {
            title: 'text',
            subtitle: 'author'
        },
        prepare(selection) {
            return {
                title: selection.title,
                subtitle: selection.subtitle,
                icon: BlockquoteIcon
            }
        }
    }
})