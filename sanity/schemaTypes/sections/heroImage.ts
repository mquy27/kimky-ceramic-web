import { defineField, defineType } from 'sanity'
import { HeroImagePreview } from '../../components/HeroImagePreview'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'
import { blockSpacingField } from '../shared/blockSpacing'

export default defineType({
    name: 'heroImage',
    title: 'Hero Image',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'mediaType',
            title: 'Loại media',
            type: 'string',
            options: {
                list: [
                    { title: 'Hình ảnh', value: 'image' },
                    { title: 'Video', value: 'video' },
                ],
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'image',
        }),
        defineField({
            name: 'image',
            title: 'Ảnh chính',
            type: 'image',
            options: {
                hotspot: true,
            },
            hidden: ({ parent }) => parent?.mediaType === 'video',
        }),
        defineField({
            name: 'video',
            title: 'Video',
            type: 'file',
            options: {
                accept: 'video/*',
            },
            hidden: ({ parent }) => parent?.mediaType !== 'video',
        }),
        defineField({
            name: 'title',
            title: 'Tiêu đề',
            type: 'string',
        }),
        defineField({
            name: 'content',
            title: 'Nội dung',
            type: 'text',
        }),
        defineField({
            name: 'caption',
            title: 'Chú thích ảnh (Thẻ Alt SEO)',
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
            components: {
                input: VisualSelector
            },
            initialValue: 'full',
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