import { defineField, defineType } from 'sanity'
import { QuotePreview } from '../../components/QuotePreview'
import { BlockquoteIcon } from '@sanity/icons'

export default defineType({
    name: 'quote',
    title: 'Trích dẫn (Quote)',
    type: 'object',
    fields: [
        defineField({
            name: 'text',
            title: 'Nội dung trích dẫn',
            type: 'text',
            rows: 3
        }),
        defineField({
            name: 'author',
            title: 'Tác giả (Optional)',
            type: 'string'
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