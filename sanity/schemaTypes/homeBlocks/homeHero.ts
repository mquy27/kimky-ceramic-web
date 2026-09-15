import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homeHero',
    title: 'Khối Hero (Trang chủ)',
    type: 'object',
    fields: [
        defineField({
            name: 'heading',
            title: 'Tiêu đề chính',
            type: 'string',
        }),
        defineField({
            name: 'subheading',
            title: 'Mô tả ngắn',
            type: 'text',
        }),
        defineField({
            name: 'buttonText',
            title: 'Chữ nút bấm (VD: Tìm hiểu ngay)',
            type: 'string',
        }),
        defineField({
            name: 'buttonLink',
            title: 'Đường dẫn liên kết',
            type: 'string',
        }),
        defineField({
            name: 'topProducts',
            title: 'Các Sản Phẩm Top Bán Chạy',
            type: 'array',
            of: [
                {
                    type: 'reference',
                    to: [{ type: 'product' }],
                    options: {
                        filter: ({ document }) => {
                            const lang = (document as any)?.language || 'vi';
                            return {
                                filter: 'language == $language',
                                params: { language: lang }
                            }
                        }
                    }
                }
            ]
        }),
        defineField({
            name: 'rightImageCaption',
            title: 'Dòng chữ trên ảnh phải (VD: Top sản phẩm bán chạy)',
            type: 'string',
        }),
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare({ title }) {
            return {
                title: title || 'Khối Hero',
                subtitle: 'Home Hero Component',
            }
        }
    }
})
