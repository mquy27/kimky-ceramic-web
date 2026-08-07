import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { MosaicGalleryPreview } from '../../components/MosaicGalleryPreview'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'

export default defineType({
    name: 'mosaicGallery',
    title: 'Bộ Ảnh / Video (Mosaic)',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'images',
            title: 'Chọn 1, 2 hoặc 3 Ảnh / Video',
            type: 'array',
            of: [
                {
                    type: 'image',
                    options: { hotspot: true },
                    title: 'Ảnh',
                    fields: [
                        defineField({
                            name: 'caption',
                            type: 'string',
                            title: 'Mô tả (Caption)',
                            description: 'Văn bản chú thích hiển thị dưới hoặc trên ảnh'
                        }),
                        defineField({
                            name: 'captionUrl',
                            type: 'url',
                            title: 'Đường dẫn liên kết (Credit / Nguồn)',
                            description: 'Thêm đường dẫn nếu muốn gắn link credit cho ảnh'
                        })
                    ]
                },
                {
                    type: 'object',
                    title: 'Video',
                    name: 'videoItem',
                    fields: [
                        defineField({
                            name: 'videoFile',
                            type: 'file',
                            title: 'File Video',
                            options: { accept: 'video/*' }
                        }),
                        defineField({
                            name: 'caption',
                            type: 'string',
                            title: 'Mô tả (Caption)',
                            description: 'Văn bản chú thích hiển thị dưới hoặc trên video'
                        }),
                        defineField({
                            name: 'captionUrl',
                            type: 'url',
                            title: 'Đường dẫn liên kết (Credit / Nguồn)',
                            description: 'Thêm đường dẫn nếu muốn gắn link credit cho video'
                        })
                    ]
                }
            ],
            validation: (rule) => rule.required().min(1).max(3).error('Bắt buộc phải chọn tối thiểu 1 và tối đa 3 ảnh/video.')
        }),
        defineField({
            name: 'singleLayout',
            title: 'Layout khi có 1 Ảnh/Video',
            type: 'string',
            options: {
                list: [
                    { title: 'Nằm giữa (Full Width)', value: 'full' },
                    { title: 'Nằm giữa (Rộng nửa)', value: 'center' },
                    { title: 'Nằm trái (Rộng nửa)', value: 'left' },
                    { title: 'Nằm phải (Rộng nửa)', value: 'right' }
                ]
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'full',
            hidden: ({ parent }) => !parent?.images || parent.images.length !== 1
        }),
        defineField({
            name: 'layoutType',
            title: 'Kiểu xếp khi có 3 Ảnh/Video',
            type: 'string',
            options: {
                list: [
                    { title: 'Ảnh to bên Trái', value: 'left-big' },
                    { title: 'Ảnh to bên Phải', value: 'right-big' },
                    { title: 'Bố cục tự do (Scattered)', value: 'scattered' }
                ]
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'left-big',
            hidden: ({ parent }) => !parent?.images || parent.images.length !== 3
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
    components: {
        preview: MosaicGalleryPreview
    },
    preview: {
        select: {
            images: 'images',
            layout: 'layoutType'
        }
    }
})