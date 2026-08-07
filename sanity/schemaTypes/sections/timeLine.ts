import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'

export default defineType({
    name: 'timeLine',
    title: 'Timeline Step',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'title',
            title: 'Tên bước (Step title)',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Mô tả (Description)',
            type: 'text',
        }),
        defineField({
            name: 'duration',
            title: 'Thời lượng (Duration)',
            type: 'string',
            description: 'VD: 30 phút, 1 tiếng',
        }),
        defineField({
            name: 'mediaType',
            title: 'Ảnh/Video minh họa',
            type: 'string',
            options: {
                list: [
                    { title: 'Ảnh', value: 'image' },
                    { title: 'Video', value: 'video' }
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
            name: 'reverse',
            title: 'Đảo ngược vị trí? (Ảnh trái - Chữ phải)',
            type: 'boolean',
            initialValue: false,
            description: 'Bật lên thì Ảnh sẽ nằm bên Trái. Tắt đi thì Ảnh nằm bên Phải.'
        }),
        defineField({
            name: 'layoutPreview',
            title: 'Mô phỏng Giao diện',
            type: 'string',
            components: {
                input: LiveLayoutPreview
            }
        })
    ],
})
