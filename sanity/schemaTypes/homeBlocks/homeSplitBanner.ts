import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homeSplitBanner',
    title: 'Banner Chia Đôi (Nửa chữ / Nửa hình)',
    type: 'object',
    fields: [
        defineField({
            name: 'heading',
            title: 'Tiêu đề (VD: Bộ Sưu Tập Mới)',
            type: 'string',
        }),
        defineField({
            name: 'subheading',
            title: 'Mô tả',
            type: 'text',
        }),
        defineField({
            name: 'patterns',
            title: 'Hình nền hoa văn (Background Image)',
            description: 'Hình hoa văn trải rộ phía sau (VD: Hoa văn xanh đậm)',
            type: 'image',
        }),
        defineField({
            name: 'selectedProducts',
            title: 'Chọn các sản phẩm hiển thị trên nền',
            description: 'Các sản phẩm này sẽ được hiển thị dạng thẻ trượt (Carousel) đè lên hình nền.',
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
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare({ title }) {
            return {
                title: title || 'Bộ Sưu Tập Sản Phẩm Mới',
                subtitle: 'Split Banner Products Component',
            }
        }
    }
})
