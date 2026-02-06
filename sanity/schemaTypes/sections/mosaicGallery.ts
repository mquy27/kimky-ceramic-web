import { defineField, defineType } from 'sanity'
import { MosaicGalleryPreview } from '../../components/MosaicGalleryPreview'

export default defineType({
    name: 'mosaicGallery',
    title: 'Bộ 3 Ảnh (Mosaic)',
    type: 'object',
    fields: [
        defineField({
            name: 'images',
            title: 'Chọn đúng 3 ảnh',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            validation: (rule) => rule.required().min(3).max(3).error('Bắt buộc phải chọn đúng 3 ảnh để lên layout đẹp nhất.')
        }),
        defineField({
            name: 'layoutType',
            title: 'Kiểu xếp',
            type: 'string',
            options: {
                list: [
                    { title: 'Ảnh to bên Trái', value: 'left-big' },
                    { title: 'Ảnh to bên Phải', value: 'right-big' },
                    { title: 'Bố cục tự do (Scattered)', value: 'scattered' }
                ]
            },
            initialValue: 'left-big'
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