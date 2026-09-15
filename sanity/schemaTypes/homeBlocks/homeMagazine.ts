import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homeMagazine',
    title: 'Khối Tạp Chí (Lưới Ảnh)',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Tiêu đề khối (tùy chọn)',
            type: 'string',
        }),
        defineField({
            name: 'layout',
            title: 'Bố cục lưới',
            type: 'string',
            options: {
                list: [
                    { title: '2 Ảnh Vuông Bằng Nhau', value: 'equal-square' },
                    { title: 'Bất Đối Xứng (1 Ngắn - 1 Dài)', value: 'asymmetric' }
                ],
                layout: 'dropdown'
            },
            initialValue: 'equal-square',
        }),
        defineField({
            name: 'selectedPosts',
            title: 'Chọn các bài viết hiển thị',
            description: 'Tối đa 2 bài viết cho một khối lưới',
            type: 'array',
            validation: (rule) => rule.max(2),
            of: [
                {
                    type: 'reference',
                    to: [{ type: 'post' }],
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
        })
    ],
    preview: {
        select: {
            title: 'title',
            layout: 'layout',
        },
        prepare({ title, layout }) {
            return {
                title: title || `Lưới ${layout === 'equal-square' ? '(2 Ảnh Vuông)' : '(1 Dài - 1 Ngắn)'}`,
                subtitle: 'Magazine Component',
            }
        }
    }
})
