import { defineField, defineType } from 'sanity'
import { HeroImagePreview } from '../../components/HeroImagePreview'

export default defineType({
    name: 'heroImage',
    title: 'Hero Image',
    type: 'object',
    fields: [
        defineField({
            name: 'image',
            title: 'Ảnh chính',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'caption',
            title: 'Chú thích ảnh',
            type: 'string',
        }),
        defineField({
            name: 'layout',
            title: 'kiểu hiển thị',
            type: 'string',
            options: {
                list: [
                    { title: 'Full width', value: 'full' },
                    { title: 'Có lề 2 bên', value: 'half' },
                ],
            },
            initialValue: 'full',
        }),
    ],
    components: {
        preview: HeroImagePreview
    },
    preview: {
        select: {
            title: 'caption',
            media: 'image',
            layout: 'layout'
        }
    }
})