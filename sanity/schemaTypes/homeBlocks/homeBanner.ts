import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homeBanner',
    title: 'Khối Banner Ngang',
    type: 'object',
    fields: [
        defineField({
            name: 'selectedPost',
            title: 'Chọn bài viết để hiển thị Banner',
            description: 'Ảnh bìa và tiêu đề của bài viết sẽ được tự động lấy làm Banner ngang',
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
        }),
    ],
    preview: {
        select: {
            title: 'caption',
        },
        prepare({ title }) {
            return {
                title: title || 'Khối Banner Ngang',
                subtitle: 'Home Banner Component',
            }
        }
    }
})
